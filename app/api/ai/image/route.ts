import { fal } from "@fal-ai/client";
import { NextResponse, type NextRequest } from "next/server";

const FAL_MODEL = "fal-ai/flux/schnell";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const apiKey = process.env.FAL_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing Fal API key." },
      { status: 500 },
    );
  }

  let body: { prompt?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";

  if (!prompt) {
    return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
  }

  fal.config({ credentials: apiKey });

  try {
    const result = (await fal.subscribe(FAL_MODEL, {
      input: {
        prompt,
        image_size: "landscape_4_3",
        num_inference_steps: 4,
        num_images: 1,
      },
    })) as {
      images?: Array<{ url?: string }>;
    };

    const url = result.images?.[0]?.url;

    if (!url) {
      return NextResponse.json(
        { error: "Fal returned no image URL." },
        { status: 502 },
      );
    }

    return NextResponse.json({ url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Image generation failed.";
    return NextResponse.json(
      { error: message },
      { status: 502 },
    );
  }
}