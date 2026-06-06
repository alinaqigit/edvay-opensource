import type {
  ParsedResponseSegment,
  ResolvedResponseSegment,
} from "@/lib/ai-response-segments";

const IMAGE_CACHE_STORAGE_KEY = "edvay-ai-image-cache:v1";

const inMemoryImageCache = new Map<string, string>();
const pendingImageRequests = new Map<string, Promise<string>>();
let hasHydratedLocalCache = false;

type ImageCacheState = Record<string, string>;

function canUseLocalStorage() {
  return typeof window !== "undefined";
}

function readLocalCache(): ImageCacheState {
  if (!canUseLocalStorage()) {
    return {};
  }

  try {
    const rawCache = window.localStorage.getItem(IMAGE_CACHE_STORAGE_KEY);
    if (!rawCache) {
      return {};
    }

    const parsed = JSON.parse(rawCache) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return Object.entries(parsed).reduce<ImageCacheState>((accumulator, [key, value]) => {
        if (typeof value === "string" && value.length > 0) {
          accumulator[key] = value;
        }

        return accumulator;
      }, {});
    }
  } catch {
    return {};
  }

  return {};
}

function writeLocalCache(cache: ImageCacheState) {
  if (!canUseLocalStorage()) {
    return;
  }

  try {
    window.localStorage.setItem(IMAGE_CACHE_STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota and privacy mode failures.
  }
}

function ensureLocalCacheHydrated() {
  if (hasHydratedLocalCache) {
    return;
  }

  hasHydratedLocalCache = true;
  const localCache = readLocalCache();

  for (const [prompt, url] of Object.entries(localCache)) {
    inMemoryImageCache.set(prompt, url);
  }
}

async function requestImageUrl(prompt: string) {
  const response = await fetch("/api/ai/image", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    const errorBody = (await response.json().catch(() => ({}))) as {
      error?: string;
    };

    throw new Error(errorBody.error || "Image generation failed.");
  }

  const data = (await response.json()) as { url?: string };

  if (!data.url) {
    throw new Error("Missing generated image URL.");
  }

  return data.url;
}

export async function generateImageCached(prompt: string) {
  const normalizedPrompt = prompt.trim();

  if (!normalizedPrompt) {
    throw new Error("Image prompt is required.");
  }

  ensureLocalCacheHydrated();

  const cachedUrl = inMemoryImageCache.get(normalizedPrompt);
  if (cachedUrl) {
    return cachedUrl;
  }

  const pendingRequest = pendingImageRequests.get(normalizedPrompt);
  if (pendingRequest) {
    return pendingRequest;
  }

  const request = requestImageUrl(normalizedPrompt)
    .then((url) => {
      inMemoryImageCache.set(normalizedPrompt, url);
      writeLocalCache(Object.fromEntries(inMemoryImageCache.entries()));
      return url;
    })
    .finally(() => {
      pendingImageRequests.delete(normalizedPrompt);
    });

  pendingImageRequests.set(normalizedPrompt, request);
  return request;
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