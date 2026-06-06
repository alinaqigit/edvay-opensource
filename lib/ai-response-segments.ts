export type TextResponseSegment = {
  type: "text";
  content: string;
};

export type ImageResponseSegment = {
  type: "image";
  prompt: string;
};

export type ParsedResponseSegment = TextResponseSegment | ImageResponseSegment;

export type ResolvedTextResponseSegment = TextResponseSegment;

export type ResolvedImageResponseSegment = ImageResponseSegment & {
  url?: string;
  status?: "loading" | "loaded" | "error";
  error?: string;
};

export type ResolvedResponseSegment =
  | ResolvedTextResponseSegment
  | ResolvedImageResponseSegment;

const IMAGE_TAG_REGEX = /(\[IMAGE_GEN:[\s\S]*?\])/g;

export function parseResponseSegments(
  responseText: string,
): ParsedResponseSegment[] {
  const parts = responseText.split(IMAGE_TAG_REGEX);

  return parts
    .map((part) => {
      const match = part.match(/\[IMAGE_GEN:([\s\S]*?)\]/);

      if (match) {
        return {
          type: "image" as const,
          prompt: match[1].trim(),
        };
      }

      return {
        type: "text" as const,
        content: part.trim(),
      };
    })
    .filter((segment): segment is ParsedResponseSegment => {
      if (segment.type === "text") {
        return segment.content.length > 0;
      }

      return segment.prompt.length > 0;
    });
}