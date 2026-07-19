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

async function logAICall({
  supabaseUrl,
  supabaseKey,
  cookieStore,
  userId,
  grade,
  prompt,
  sessionId,
  success,
  text1,
  finishReason,
  usage,
  errorMessage,
  latencyMs,
}: {
  supabaseUrl: string;
  supabaseKey: string;
  cookieStore: any;
  userId: string | null;
  grade: string;
  prompt: string;
  sessionId?: string | null;
  success: boolean;
  text1?: string | null;
  finishReason?: string | null;
  usage?: any;
  errorMessage?: string | null;
  latencyMs: number;
}) {
  const logData = {
    user_id: userId,
    grade,
    prompt,
    session_id: sessionId || null,
    success,
    text1: text1 || null,
    text2: null,
    image_prompt: null,
    image_url: null,
    graph: null,
    finish_reason: finishReason || null,
    tokens_used: usage || null,
    error_message: errorMessage || null,
    latency_ms: latencyMs,
  };

  // Structured stdout console log
  console.info("AI_CALL_LOG:", JSON.stringify(logData));

  // Supabase DB insertion
  try {
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {
          // No side-effects during logging
        },
      },
    });

    const { error } = await supabase.from("ai_logs").insert([logData]);
    if (error) {
      console.error("Failed to insert AI log into Supabase:", error);
    }
  } catch (err) {
    console.error("Exception during database logging:", err);
  }
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "";

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { error: "Supabase configuration is missing." },
      { status: 500 },
    );
  }

  let body: { topic?: unknown; questionCount?: unknown; difficulty?: unknown; sessionId?: unknown; session_id?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const questionCount = typeof body.questionCount === "number" ? body.questionCount : 5;
  const difficulty = typeof body.difficulty === "string" ? body.difficulty : "medium";
  const rawSessionId = typeof body.session_id === "string" ? body.session_id.trim() : (typeof (body as any).sessionId === "string" ? (body as any).sessionId.trim() : "");
  const sessionId = rawSessionId || crypto.randomUUID();

  let userId: string | null = null;
  let grade = "7"; // default fallback grade
  let pupilData: { grade?: string; name?: string; age?: number; fav_subjects?: string[]; struggles?: string[] } | null = null;
  const cookieStore = await cookies();

  async function logAndSendResponse(
    status: number,
    payload: any,
    isSuccess: boolean,
    details?: {
      text1?: string | null;
      finishReason?: string | null;
      usage?: any;
      errorMessage?: string | null;
    }
  ) {
    const latencyMs = Date.now() - startTime;
    await logAICall({
      supabaseUrl,
      supabaseKey,
      cookieStore,
      userId,
      grade,
      prompt: `Quiz on: ${topic} (Count: ${questionCount}, Difficulty: ${difficulty})`,
      sessionId,
      success: isSuccess,
      text1: details?.text1,
      finishReason: details?.finishReason,
      usage: details?.usage,
      errorMessage: details?.errorMessage,
      latencyMs,
    });
    return NextResponse.json(payload, { status });
  }

  // 1. Authenticate user and get grade
  try {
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
      return logAndSendResponse(401, { error: "Unauthorized." }, false, { errorMessage: "Unauthorized" });
    }
    userId = user.id;

    const { data: pupil } = await supabase
      .from("pupil")
      .select("grade, name, age, fav_subjects, struggles")
      .eq("user_id", user.id)
      .maybeSingle();
    
    if (pupil) {
      pupilData = pupil;
      if (pupil.grade) {
        grade = pupil.grade;
      }
    }
  } catch (error: any) {
    console.error("Auth check or pupil grade retrieval failed:", error);
    return logAndSendResponse(401, { error: "Authentication failed." }, false, { errorMessage: error.message });
  }

  if (!topic) {
    return logAndSendResponse(400, { error: "Topic is required." }, false, { errorMessage: "Topic is required" });
  }

  // 2. API Key check
  let apiKey = process.env.DEEPSEEK_API_KEY || "";
  if (apiKey) {
    apiKey = apiKey.replace(/^["']|["']$/g, "").trim();
  }

  if (!apiKey) {
    return logAndSendResponse(500, { error: "DeepSeek API key is not configured." }, false, { errorMessage: "DeepSeek API key is not configured" });
  }

  const model = process.env.DEEPSEEK_MODEL || DEFAULT_MODEL;
  const baseHeaders = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };

  const difficultyInstruction = DIFFICULTY_PROMPTS[difficulty] || DIFFICULTY_PROMPTS.medium;

  const contextItems: string[] = [`- Grade: Grade ${grade}`];
  if (pupilData?.name) contextItems.push(`- Name: ${pupilData.name}`);
  if (pupilData?.age) contextItems.push(`- Age: ${pupilData.age} years old`);
  if (pupilData?.fav_subjects?.length) contextItems.push(`- Favorite Subjects: ${pupilData.fav_subjects.join(", ")}`);
  if (pupilData?.struggles?.length) contextItems.push(`- Struggles With: ${pupilData.struggles.join(", ")}`);

  const studentContextStr = `Student Onboarding Profile Context:\n${contextItems.join('\n')}\n`;

  const systemPrompt = `You are a quiz generator for children. Generate exactly ${questionCount} multiple-choice questions about "${topic}".

${studentContextStr}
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
    const finishReason = data.choices?.[0]?.finish_reason || "stop";
    const usage = data.usage || null;

    let jsonStr = content;
    const fenceMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fenceMatch) {
      jsonStr = fenceMatch[1];
    }

    const parsed = JSON.parse(jsonStr.trim());
    return logAndSendResponse(200, parsed, true, {
      text1: jsonStr.trim(),
      finishReason,
      usage,
    });
  } catch (error: any) {
    console.error("Quiz generation route error:", error);
    return logAndSendResponse(502, { error: "Failed to generate quiz.", details: error.message }, false, {
      errorMessage: error.message,
    });
  }
}
