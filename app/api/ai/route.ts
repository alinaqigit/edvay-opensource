import { NextResponse, type NextRequest } from "next/server";

const MODEL = process.env.OPENROUTER_MODEL || "google/gemini-3.5-flash";
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const MAX_PROMPT_LENGTH = 4000;
const MAX_CONTINUATIONS = 3;

const BASE_SYSTEM_PROMPT =
  "You are a patient, friendly tutor. Explain concepts clearly for a student, " +
  "use simple language, and include a short example. If a question is ambiguous, " +
  "make a reasonable assumption and continue without asking a follow-up question.";

const IMAGE_GENERATION_PROMPT =
  "When explaining a concept that has multiple parts or steps, embed image generation " +
  "placeholders between explanation segments where a visual would genuinely aid understanding. " +
  "Use this exact format on its own line: [IMAGE_GEN: ]. " +
  "Rules for writing the image generation prompt: be concise and visual, describe exactly what should be depicted, " +
  "always end with the best matching style keyword set, never reuse the explanation text as-is, use at most one [IMAGE_GEN] tag per concept section, " +
  "only insert it when a visual genuinely adds value, and do not insert it at the very beginning or very end of a response. " +
  "Style keywords: Biology / Medicine -> educational diagram, clean linework, labeled, white background; " +
  "Physics / Math -> minimalist schematic, precise lines, black and white; " +
  "Chemistry -> molecular diagram style, clean, labeled; " +
  "History / Geography -> illustrated map, soft muted colors, editorial style; " +
  "General concept -> flat illustration, simple, clear, minimal. " +
  "Example of correct output: The heart is a muscular organ divided into four chambers... [IMAGE_GEN: cross-section of human heart showing four chambers with labeled arrows indicating blood flow direction, educational diagram, clean linework, white background] The left ventricle has the thickest walls because it must push blood through the entire body... [IMAGE_GEN: zoomed illustration of left ventricle with muscle wall thickness highlighted, comparison to right ventricle, anatomical diagram style, labeled] This pumping cycle repeats 60–100 times per minute at rest...";

function buildSystemPrompt(grade: string) {
  if (!grade) {
    return `${BASE_SYSTEM_PROMPT} ${IMAGE_GENERATION_PROMPT}`;
  }

  return (
    `${BASE_SYSTEM_PROMPT} ` +
    `The student is in grade ${grade}. ` +
    "Use age-appropriate language and examples. Do not ask follow-up questions; " +
    "give the best possible complete answer in one response. " +
    IMAGE_GENERATION_PROMPT
  );
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing OpenRouter API key." },
      { status: 500 },
    );
  }

  let body: { prompt?: unknown; grade?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  const grade =
    typeof body.grade === "string" ? body.grade.trim().slice(0, 32) : "";

  if (!prompt) {
    return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
  }

  if (prompt.length > MAX_PROMPT_LENGTH) {
    return NextResponse.json(
      { error: "Prompt is too long." },
      { status: 400 },
    );
  }

  const origin = request.headers.get("origin") || "";
  const host = request.headers.get("host") || "";
  const referer = origin || (host ? `http://${host}` : "");
  const appName = process.env.OPENROUTER_APP_NAME || "Edvay";

  const baseHeaders = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    ...(referer ? { "HTTP-Referer": referer } : {}),
    "X-Title": appName,
  };

  const baseMessages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: "system", content: buildSystemPrompt(grade) },
    { role: "user", content: prompt },
  ];

  let combinedText = "";
  let finishReason: string | undefined;
  let usage:
    | { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number }
    | undefined;

  for (let attempt = 0; attempt <= MAX_CONTINUATIONS; attempt += 1) {
    const response = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: baseHeaders,
      body: JSON.stringify({
        model: MODEL,
        messages: baseMessages,
        temperature: 0.4,
        max_tokens: 1400,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        {
          error: "LLM request failed.",
          details: errorText,
          status: response.status,
        },
        { status: 502 },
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
      return NextResponse.json(
        { error: "Empty response from model." },
        { status: 502 },
      );
    }

    combinedText = combinedText ? `${combinedText}\n\n${text}` : text;

    if (finishReason !== "length") {
      break;
    }

    baseMessages.push({ role: "assistant", content: text });
    baseMessages.push({ role: "user", content: "Continue from where you left off." });
  }

  return NextResponse.json({
    text: combinedText,
    finishReason,
    usage,
  });
}
