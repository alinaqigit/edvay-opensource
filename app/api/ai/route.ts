import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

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
  "4. Structure: You must organize the explanation using these exact Markdown headings and horizontal rules to answer three core questions in this exact order:\n" +
  "   - \"### ❓ What is it?\" followed immediately by \"---\" on the next line, then your explanation.\n" +
  "   - \"### ⚙️ How does it work?\" followed immediately by \"---\" on the next line, then your explanation.\n" +
  "   - \"### 🌟 Why is it important?\" followed immediately by \"---\" on the next line, then your explanation.\n" +
  "5. Mermaid Graph: If a visual flowchart helps explain the concept, append a valid Mermaid.js diagram code block at the very end of your response, wrapped in ```mermaid ... ```. Otherwise, omit it.\n" +
  "6. CRITICAL SAFETY RULE: You must never output inappropriate, violent, suggestive, adult, harmful, or sensitive content. " +
  "If the student's prompt is inappropriate, unsafe, or violates safety guidelines, you must refuse politely and redirect them to a positive learning topic.\n\n" +
  "Output your response directly as raw Markdown. Do not wrap the entire response in outer markdown code blocks or JSON fences.";

interface PupilContext {
  grade?: string | null;
  name?: string | null;
  age?: number | null;
  fav_subjects?: string[] | null;
  struggles?: string[] | null;
}

function buildSystemPrompt(pupil: PupilContext) {
  const targetGrade = pupil.grade || "7"; // Default to middle school Grade 7
  let prompt = `${BASE_SYSTEM_PROMPT}\nTarget Student Level: Grade ${targetGrade}. Ensure tone, vocabulary complexity, and examples match this specific grade level.`;

  const contextItems: string[] = [];
  if (pupil.name) {
    contextItems.push(`- Name: ${pupil.name}`);
  }
  if (pupil.age) {
    contextItems.push(`- Age: ${pupil.age} years old`);
  }
  if (pupil.fav_subjects && pupil.fav_subjects.length > 0) {
    contextItems.push(`- Favorite Subjects: ${pupil.fav_subjects.join(", ")}`);
  }
  if (pupil.struggles && pupil.struggles.length > 0) {
    contextItems.push(`- Subjects/Topics Struggling With: ${pupil.struggles.join(", ")}`);
  }

  if (contextItems.length > 0) {
    prompt += `\n\nStudent Onboarding Profile Context:\n${contextItems.join("\n")}\nPersonalize your response, analogies, and examples based on this student's background (e.g. weave in analogies related to their favorite subjects and provide extra clear explanations for topics they struggle with).`;
  }

  return prompt;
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

  let body: { prompt?: unknown; session_id?: unknown; stream?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  const rawSessionId = typeof body.session_id === "string" ? body.session_id.trim() : (typeof (body as any).sessionId === "string" ? (body as any).sessionId.trim() : "");
  const sessionId = rawSessionId || crypto.randomUUID();
  const streamRequested = body.stream === true;

  let userId: string | null = null;
  let grade = "3"; // Default fallback grade
  let pupilContext: PupilContext = {};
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

    // Retrieve pupil profile metadata (excluding learning_style)
    const { data: pupil } = await supabase
      .from("pupil")
      .select("grade, name, age, fav_subjects, struggles")
      .eq("user_id", user.id)
      .maybeSingle();
    
    if (pupil) {
      pupilContext = pupil;
      if (pupil.grade) {
        grade = pupil.grade;
      }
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
    { role: "system", content: buildSystemPrompt(pupilContext) },
  ];

  // Append history securely if present
  if (pastLogs && pastLogs.length > 0) {
    for (const log of pastLogs) {
      baseMessages.push({ role: "user", content: log.prompt });
      baseMessages.push({
        role: "assistant",
        content: `${log.text1}\n\n${log.text2 || ""}`,
      });
    }
  }

  // Append current prompt
  baseMessages.push({ role: "user", content: prompt });

  if (streamRequested) {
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
          stream: true,
          stream_options: { include_usage: true },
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

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body!.getReader();
        const decoder = new TextDecoder();
        let done = false;
        let buffer = "";
        let accumulatedText = "";
        let usageVal: any = null;

        while (!done) {
          const { value, done: readerDone } = await reader.read();
          done = readerDone;
          if (value) {
            buffer += decoder.decode(value, { stream: !done });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed) continue;
              if (trimmed === "data: [DONE]") continue;

              if (trimmed.startsWith("data: ")) {
                try {
                  const parsed = JSON.parse(trimmed.slice(6));
                  if (parsed.usage) {
                    usageVal = parsed.usage;
                  }
                  const content = parsed.choices?.[0]?.delta?.content || "";
                  if (content) {
                    accumulatedText += content;
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: content })}\n\n`));
                  }
                } catch (e) {
                  // Ignore incomplete JSON lines
                }
              }
            }
          }
        }

        // Log the call in background
        const latencyMs = Date.now() - startTime;
        let text1Val = accumulatedText;
        let text2Val = "";
        let graphVal: string | null = null;

        // Split text1 and text2
        const parts = accumulatedText.split("### 🌟 Why is it important?");
        text1Val = parts[0].trim();
        if (parts[1]) {
          text2Val = `### 🌟 Why is it important?\n${parts[1]}`.trim();
        }

        // Extract graph if present
        const mermaidMatch = accumulatedText.match(/```mermaid([\s\S]*?)(?:```|$)/);
        if (mermaidMatch) {
          graphVal = mermaidMatch[1].trim();
          text1Val = text1Val.replace(/```mermaid[\s\S]*?(?:```|$)/, "").trim();
          if (text2Val) {
            text2Val = text2Val.replace(/```mermaid[\s\S]*?(?:```|$)/, "").trim();
          }
        }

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
            success: true,
            text1: text1Val,
            text2: text2Val || undefined,
            graph: graphVal || undefined,
            finishReason: "stop",
            usage: usageVal,
            latencyMs,
          });
        } catch (logErr) {
          console.error("Logging in stream failed:", logErr);
        }

        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  }

  // Non-streaming request for backward compatibility/unit tests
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
    baseMessages.push({ role: "user", content: "Continue your response from where you left off." });
  }

  let text1Val = combinedText;
  let text2Val = "";
  let graphVal: string | null = null;

  // Split text1 and text2
  const parts = combinedText.split("### 🌟 Why is it important?");
  text1Val = parts[0].trim();
  if (parts[1]) {
    text2Val = `### 🌟 Why is it important?\n${parts[1]}`.trim();
  }

  // Extract graph if present
  const mermaidMatch = combinedText.match(/```mermaid([\s\S]*?)(?:```|$)/);
  if (mermaidMatch) {
    graphVal = mermaidMatch[1].trim();
    text1Val = text1Val.replace(/```mermaid[\s\S]*?(?:```|$)/, "").trim();
    if (text2Val) {
      text2Val = text2Val.replace(/```mermaid[\s\S]*?(?:```|$)/, "").trim();
    }
  }

  return logAndSendResponse(
    200,
    {
      text1: text1Val,
      text2: text2Val || null,
      graph: graphVal,
      text: combinedText,
      finishReason,
      usage,
    },
    true,
    {
      text1: text1Val,
      text2: text2Val || undefined,
      graph: graphVal || undefined,
      finishReason,
      usage,
    },
  );
}
