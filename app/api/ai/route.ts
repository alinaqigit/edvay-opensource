import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { generateImageURL } from "../../../lib/ai-image-generator";

const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
const DEFAULT_MODEL = "deepseek-chat";
const MAX_PROMPT_LENGTH = 4000;
const MAX_CONTINUATIONS = 3;

const BASE_SYSTEM_PROMPT =
  "You are a friendly, encouraging virtual tutor designed specifically for middle school students (ages 11-14). " +
  "Your writing style must be extremely engaging, informal, and conversational. Follow these stylistic rules for the text content:\n" +
  "1. Tone: Warm, casual, and energetic (use lowercase styling and friendly punctuation where appropriate, e.g., 'hey! 🌱', 'so picture this 🗺️', 'think of a... like a... 🧠').\n" +
  "2. Analogy: Start with a strong, highly relatable analogy immediately (e.g., a leaf is a 'tiny solar kitchen', gravity is an 'invisible magnet', a computer is a 'super-fast brain').\n" +
  "3. Comprehensiveness & Formatting: Make the explanation a bit more comprehensive and clear. Use bullet points (using '-') or lists where appropriate to break down complex processes and make them easier to read.\n" +
  "4. Structure: You must organize the explanation using these exact Markdown headings and horizontal rules to answer three core questions:\n" +
  "   - \"### ❓ What is it?\" followed immediately by \"---\" on the next line, then your explanation.\n" +
  "   - \"### ⚙️ How does it work?\" followed immediately by \"---\" on the next line, then your explanation.\n" +
  "   - \"### 🌟 Why is it important?\" followed immediately by \"---\" on the next line, then your explanation.\n" +
  "   Distribute these three sections across the \"text1\" and \"text2\" keys (e.g., put the first two in \"text1\", and the third in \"text2\").\n" +
  "5. CRITICAL SAFETY RULE: You must never output inappropriate, violent, suggestive, adult, harmful, or sensitive content. " +
  "If the student's prompt is inappropriate, unsafe, or violates safety guidelines, you must refuse politely and redirect them to a positive learning topic.\n\n" +
  "You must respond with a JSON object containing exactly the following keys:\n" +
  "- \"text1\": The first part of the explanation in this age-appropriate, conversational style. This key is COMPULSORY and must always be provided.\n" +
  "- \"imagePrompt\": A concise, highly visual prompt for generating a safe, age-appropriate educational image depicting the concept. The image must be completely clean, safe for kids, have less/no text, and present the concept through a concrete action. If no image is needed to explain the concept, set this key to null.\n" +
  "- \"text2\": The second part of the explanation in the same conversational style, continuing from where the first part left off. If not needed, set this key to null.\n" +
  "- \"graph\": A string containing a valid Mermaid.js diagram representing the concept visually. Use this ONLY if it helps visualize the middle school concept; otherwise, set this key to null.\n\n" +
  "Do not wrap your output in markdown code blocks or ```json fences; output the raw, unescaped JSON object directly.";

function buildSystemPrompt(grade: string) {
  const targetGrade = grade || "7"; // Default to middle school Grade 7
  return `${BASE_SYSTEM_PROMPT}\nTarget Student Level: Grade ${targetGrade}. Ensure tone, vocabulary complexity, and examples match this specific grade level.`;
}

async function logAICall({
  supabaseUrl,
  supabaseKey,
  cookiesStore,
  userId,
  grade,
  prompt,
  sessionId,
  success,
  text1,
  text2,
  imagePrompt,
  imageUrl,
  graph,
  finishReason,
  usage,
  errorMessage,
  latencyMs,
}: {
  supabaseUrl: string;
  supabaseKey: string;
  cookiesStore: any;
  userId: string | null;
  grade: string;
  prompt: string;
  sessionId?: string | null;
  success: boolean;
  text1?: string;
  text2?: string;
  imagePrompt?: string;
  imageUrl?: string | null;
  graph?: string | null;
  finishReason?: string;
  usage?: any;
  errorMessage?: string;
  latencyMs: number;
}) {
  const logData = {
    user_id: userId,
    grade,
    prompt,
    session_id: sessionId || null,
    success,
    text1: text1 || null,
    text2: text2 || null,
    image_prompt: imagePrompt || null,
    image_url: imageUrl || null,
    graph: graph || null,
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
          return cookiesStore.getAll();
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

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { error: "Supabase configuration is missing." },
      { status: 500 },
    );
  }

  let body: { prompt?: unknown; session_id?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  const sessionId = typeof body.session_id === "string" ? body.session_id.trim() : "";

  let userId: string | null = null;
  let grade = "3"; // Default fallback grade
  let pastLogs: Array<{ prompt: string; text1: string; text2: string }> = [];

  async function logAndSendResponse(
    status: number,
    payload: any,
    isSuccess: boolean,
    details?: {
      text1?: string;
      text2?: string;
      imagePrompt?: string;
      imageUrl?: string | null;
      graph?: string | null;
      finishReason?: string;
      usage?: any;
      errorMessage?: string;
    }
  ) {
    const latencyMs = Date.now() - startTime;
    try {
      const cookieStore = await cookies();
      void logAICall({
        supabaseUrl: supabaseUrl!,
        supabaseKey: supabaseKey!,
        cookiesStore: cookieStore,
        userId,
        grade,
        prompt,
        sessionId,
        success: isSuccess,
        text1: details?.text1,
        text2: details?.text2,
        imagePrompt: details?.imagePrompt,
        imageUrl: details?.imageUrl,
        graph: details?.graph,
        finishReason: details?.finishReason,
        usage: details?.usage,
        errorMessage: details?.errorMessage || (isSuccess ? undefined : (payload.error || JSON.stringify(payload))),
        latencyMs,
      });
    } catch (logErr) {
      console.error("Logging invocation failed:", logErr);
    }
    return NextResponse.json(payload, { status });
  }

  // 1. Validate prompt
  if (!prompt) {
    return logAndSendResponse(400, { error: "Prompt is required." }, false);
  }

  if (prompt.length > MAX_PROMPT_LENGTH) {
    return logAndSendResponse(400, { error: "Prompt is too long." }, false);
  }

  // 2. Authenticate user and retrieve student grade & temporary chat context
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
      return logAndSendResponse(401, { error: "Unauthorized." }, false);
    }

    userId = user.id;

    // Retrieve grade
    const { data: pupil } = await supabase
      .from("pupil")
      .select("grade")
      .eq("user_id", user.id)
      .maybeSingle();
    
    if (pupil?.grade) {
      grade = pupil.grade;
    }

    // Retrieve past chat logs for secure context reconstruction
    if (sessionId) {
      const { data, error } = await supabase
        .from("ai_logs")
        .select("prompt, text1, text2")
        .eq("session_id", sessionId)
        .eq("user_id", userId)
        .eq("success", true)
        .order("created_at", { ascending: false })
        .limit(5);

      if (!error && data) {
        pastLogs = [...data].reverse();
      } else if (error) {
        console.warn("Could not retrieve past context logs:", error);
      }
    }
  } catch (error) {
    console.error("Auth check or pupil context retrieval failed:", error);
    return logAndSendResponse(401, { error: "Authentication failed." }, false);
  }

  // 3. API Key check
  let apiKey = process.env.DEEPSEEK_API_KEY || "";
  if (apiKey) {
    apiKey = apiKey.replace(/^["']|["']$/g, "").trim();
  }

  if (!apiKey) {
    return logAndSendResponse(500, { error: "DeepSeek API key is not configured." }, false);
  }

  const model = process.env.DEEPSEEK_MODEL || DEFAULT_MODEL;
  const baseHeaders = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };

  const baseMessages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: "system", content: buildSystemPrompt(grade) },
  ];

  // Append history securely if present
  if (pastLogs && pastLogs.length > 0) {
    for (const log of pastLogs) {
      baseMessages.push({ role: "user", content: log.prompt });
      baseMessages.push({
        role: "assistant",
        content: JSON.stringify({
          text1: log.text1,
          imagePrompt: "",
          text2: log.text2,
          graph: null,
        }),
      });
    }
  }

  // Append current prompt
  baseMessages.push({ role: "user", content: prompt });

  let combinedText = "";
  let finishReason: string | undefined;
  let usage:
    | { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number }
    | undefined;

  for (let attempt = 0; attempt <= MAX_CONTINUATIONS; attempt += 1) {
    let response;
    try {
      response = await fetch(DEEPSEEK_URL, {
        method: "POST",
        headers: baseHeaders,
        body: JSON.stringify({
          model: model,
          messages: baseMessages,
          temperature: 0.4,
          max_tokens: 1800,
          response_format: { type: "json_object" },
        }),
      });
    } catch (fetchErr: any) {
      return logAndSendResponse(502, { error: "LLM request failed.", details: fetchErr.message }, false);
    }

    if (!response.ok) {
      const errorText = await response.text();
      return logAndSendResponse(
        502,
        {
          error: "LLM request failed.",
          details: errorText,
          status: response.status,
        },
        false,
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{
        message?: { content?: string };
        finish_reason?: string;
      }>;
      usage?: {
        prompt_tokens?: number;
        completion_tokens?: number;
        total_tokens?: number;
      };
    };

    const text = data.choices?.[0]?.message?.content?.trim();
    finishReason = data.choices?.[0]?.finish_reason;
    usage = data.usage;

    if (!text) {
      return logAndSendResponse(502, { error: "Empty response from model." }, false);
    }

    combinedText = combinedText ? `${combinedText}${text}` : text;

    if (finishReason !== "length") {
      break;
    }

    baseMessages.push({ role: "assistant", content: text });
    baseMessages.push({ role: "user", content: "Continue your JSON response from where you left off." });
  }

  // Parse structured JSON response
  let structuredData: {
    text1: string;
    imagePrompt: string | null;
    text2: string | null;
    graph: string | null;
  };

  try {
    structuredData = JSON.parse(combinedText);
  } catch (parseError) {
    console.error("Failed to parse JSON response from DeepSeek:", parseError, combinedText);
    structuredData = {
      text1: "I encountered an error trying to format the explanation. Please try again.",
      imagePrompt: `diagram of ${prompt}`,
      text2: "",
      graph: null,
    };
  }

  // Generate image URL inline from the backend if Ideogram API key is present and imagePrompt is provided
  let imageUrl: string | null = null;
  if (structuredData.imagePrompt) {
    try {
      imageUrl = await generateImageURL(structuredData.imagePrompt);
    } catch (imageError) {
      console.error("Inline image generation failed:", imageError);
    }
  }

  // Synthesize text response for backward compatibility
  const imagePlaceholder = imageUrl || structuredData.imagePrompt || "";
  const imageTag = imagePlaceholder ? `\n\n[IMAGE_GEN: ${imagePlaceholder}]` : "";
  const text2Block = structuredData.text2 ? `\n\n${structuredData.text2}` : "";
  const graphBlock = structuredData.graph ? `\n\n\`\`\`mermaid\n${structuredData.graph}\n\`\`\`` : "";

  const synthesizedText = 
    `${structuredData.text1}` +
    imageTag +
    text2Block +
    graphBlock;

  return logAndSendResponse(
    200,
    {
      text1: structuredData.text1,
      imagePrompt: structuredData.imagePrompt,
      imageUrl: imageUrl,
      text2: structuredData.text2,
      graph: structuredData.graph,
      text: synthesizedText,
      finishReason,
      usage,
    },
    true,
    {
      text1: structuredData.text1,
      text2: structuredData.text2 || undefined,
      imagePrompt: structuredData.imagePrompt || undefined,
      imageUrl,
      graph: structuredData.graph || undefined,
      finishReason,
      usage,
    },
  );
}
