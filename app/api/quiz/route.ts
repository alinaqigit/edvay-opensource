import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
const DEFAULT_MODEL = "deepseek-chat";

const DIFFICULTY_PROMPTS: Record<string, string> = {
  easy: 'Use simple, clear language appropriate for young children. Make wrong answers obviously incorrect. Questions should test basic recall.',
  medium: 'Use age-appropriate language. Wrong answers should be plausible but distinguishable. Questions should test understanding.',
  hard: 'Use analytical questions that require reasoning. Wrong answers should be very plausible. Questions should test deeper comprehension and application.',
};

export async function POST(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { error: "Supabase configuration is missing." },
      { status: 500 },
    );
  }

  // 1. Authenticate user
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        },
      },
    });

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
  } catch (error) {
    console.error("Auth check failed:", error);
    return NextResponse.json({ error: "Authentication failed." }, { status: 401 });
  }

  // 2. Parse request body
  let body: { topic?: unknown; questionCount?: unknown; difficulty?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const questionCount = typeof body.questionCount === "number" ? body.questionCount : 5;
  const difficulty = typeof body.difficulty === "string" ? body.difficulty : "medium";

  if (!topic) {
    return NextResponse.json({ error: "Topic is required." }, { status: 400 });
  }

  // 3. API Key check
  let apiKey = process.env.DEEPSEEK_API_KEY || "";
  if (apiKey) {
    apiKey = apiKey.replace(/^["']|["']$/g, "").trim();
  }

  if (!apiKey) {
    return NextResponse.json({ error: "DeepSeek API key is not configured." }, { status: 500 });
  }

  const model = process.env.DEEPSEEK_MODEL || DEFAULT_MODEL;
  const baseHeaders = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };

  const difficultyInstruction = DIFFICULTY_PROMPTS[difficulty] || DIFFICULTY_PROMPTS.medium;

  const systemPrompt = `You are a quiz generator for children. Generate exactly ${questionCount} multiple-choice questions about "${topic}".

${difficultyInstruction}

IMPORTANT: Respond ONLY with valid JSON in this exact format, no extra text:
{
  "questions": [
    {
      "question": "What is...?",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 0,
      "explanation": "Brief explanation why this is correct"
    }
  ]
}`;

  try {
    const response = await fetch(DEEPSEEK_URL, {
      method: "POST",
      headers: baseHeaders,
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Generate a quiz about: ${topic}` },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`LLM error: ${response.status} - ${errText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    let jsonStr = content;
    const fenceMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fenceMatch) {
      jsonStr = fenceMatch[1];
    }

    const parsed = JSON.parse(jsonStr.trim());
    return NextResponse.json(parsed);
  } catch (error: any) {
    console.error("Quiz generation route error:", error);
    return NextResponse.json(
      { error: "Failed to generate quiz.", details: error.message },
      { status: 502 },
    );
  }
}
