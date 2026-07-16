import type {
  ParsedResponseSegment,
  ResolvedResponseSegment,
} from "@/lib/ai-response-segments";

export async function generateImageCached(prompt: string): Promise<string> {
  const normalizedPrompt = prompt.trim();

  if (!normalizedPrompt) {
    throw new Error("Image prompt is required.");
  }

  // Return the prompt (either the pre-generated URL or the raw visual prompt text) immediately
  return normalizedPrompt;
}

export async function resolveAllImages(
  segments: ParsedResponseSegment[],
): Promise<ResolvedResponseSegment[]> {
  const imageSegments = segments.filter(
    (segment): segment is Extract<ParsedResponseSegment, { type: "image" }> =>
      segment.type === "image",
  );

  const imageResults = await Promise.allSettled(
    imageSegments.map((segment) => generateImageCached(segment.prompt)),
  );

  let imageIndex = 0;

  return segments.map((segment) => {
    if (segment.type !== "image") {
      return segment;
    }

    const result = imageResults[imageIndex];
    imageIndex += 1;

    if (result.status === "fulfilled") {
      return {
        ...segment,
        url: result.value,
        status: "loaded" as const,
      };
    }

    return {
      ...segment,
      status: "error" as const,
      error:
        result.reason instanceof Error
          ? result.reason.message
          : "Image generation failed.",
    };
  });
}