"use client";

import { ReactNode, useEffect, useMemo, useState } from "react";
import { Mic, SendHorizontal, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { parseResponseSegments, type ResolvedResponseSegment } from "@/lib/ai-response-segments";
import { resolveAllImages } from "@/lib/ai-image-client";
import RayCluster from "@/components/layout/RayCluster";

function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /(`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;

  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      parts.push(text.slice(lastIndex, index));
    }

    const token = match[0];
    if (token.startsWith("`")) {
      parts.push(
        <code
          key={`${index}-code`}
          className="rounded-md border border-white/60 bg-white/60 px-1.5 py-0.5 text-[13px] text-[#7C2D12]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else {
      const splitIndex = token.lastIndexOf("](");
      const label = token.slice(1, splitIndex);
      const href = token.slice(splitIndex + 2, -1);

      parts.push(
        <a
          key={`${index}-link`}
          className="font-semibold text-[#9A3412] underline decoration-white/80 underline-offset-4"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          {label}
        </a>
      );
    }

    lastIndex = index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function MarkdownResponse({ content }: { content: string }) {
  const sections = content
    .split(/\n{2,}/)
    .map((section) => section.trim())
    .filter(Boolean);

  return (
    <div className="max-w-none text-[15px] leading-7 tracking-[-0.01em] text-[#6C2D12] md:text-[16px]">
      {sections.map((section, sectionIndex) => {
        const lines = section.split("\n").map((line) => line.trim()).filter(Boolean);
        const firstLine = lines[0] ?? "";

        if (firstLine.startsWith("### ")) {
          return (
            <h3
              key={sectionIndex}
              className="mb-3 text-[16px] font-semibold leading-tight text-[#5D220E] md:text-[18px]"
            >
              {renderInline(firstLine.slice(4))}
            </h3>
          );
        }

        if (firstLine.startsWith("## ")) {
          return (
            <h2
              key={sectionIndex}
              className="mb-3 text-[18px] font-bold leading-tight text-[#5D220E] md:text-[21px]"
            >
              {renderInline(firstLine.slice(3))}
            </h2>
          );
        }

        if (firstLine.startsWith("# ")) {
          return (
            <h1
              key={sectionIndex}
              className="mb-4 text-[20px] font-black leading-tight text-[#5D220E] md:text-[24px]"
            >
              {renderInline(firstLine.slice(2))}
            </h1>
          );
        }

        if (lines.every((line) => /^(-|\*|\d+\.)\s+/.test(line))) {
          return (
            <ul key={sectionIndex} className="mb-4 list-disc space-y-2 pl-5">
              {lines.map((line, lineIndex) => (
                <li key={lineIndex} className="pl-1">
                  {renderInline(line.replace(/^(-|\*|\d+\.)\s+/, ""))}
                </li>
              ))}
            </ul>
          );
        }

        if (firstLine.startsWith(">")) {
          return (
            <blockquote
              key={sectionIndex}
              className="mb-4 border-l-4 border-[#F97316]/40 pl-4 italic text-[#7C2D12]/90"
            >
              {renderInline(section.replace(/^>\s?/gm, ""))}
            </blockquote>
          );
        }

        return (
          <p key={sectionIndex} className="mb-4 last:mb-0">
            {renderInline(section)}
          </p>
        );
      })}
    </div>
  );
}

function ImageSkeleton() {
  return (
    <div className="shimmer aspect-[4/3] w-full rounded-[28px] border border-white/65 bg-[linear-gradient(90deg,rgba(255,255,255,0.8)_25%,rgba(255,255,255,0.55)_50%,rgba(255,255,255,0.8)_75%)] bg-[length:200%_100%]" />
  );
}

function ResponseSegments({ responseText }: { responseText: string }) {
  const parsedSegments = useMemo(
    () => parseResponseSegments(responseText),
    [responseText],
  );
  const [resolvedResponseText, setResolvedResponseText] = useState("");
  const [resolvedSegments, setResolvedSegments] = useState<ResolvedResponseSegment[]>([]);

  useEffect(() => {
    let isActive = true;

    void resolveAllImages(parsedSegments)
      .then((resolvedSegments) => {
        if (!isActive) {
          return;
        }

        setResolvedSegments(resolvedSegments);
        setResolvedResponseText(responseText);
      });

    return () => {
      isActive = false;
    };
  }, [parsedSegments, responseText]);

  const segments =
    resolvedResponseText === responseText
      ? resolvedSegments
      : parsedSegments.map((segment) =>
          segment.type === "image"
            ? { ...segment, status: "loading" as const }
            : segment,
        );

  if (segments.length === 0) {
    return null;
  }

  return (
    <div className="space-y-5">
      {segments.map((segment, index) => {
        if (segment.type === "text") {
          return <MarkdownResponse key={`text-${index}`} content={segment.content} />;
        }

        if (segment.status === "loaded" && segment.url) {
          const isUrl = segment.url.startsWith("http://") || segment.url.startsWith("https://");
          if (isUrl) {
            return (
              <figure key={`image-${index}`} className="space-y-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={segment.url}
                  alt={segment.prompt}
                  className="w-full rounded-[28px] border border-white/70 object-cover shadow-[0_20px_60px_rgba(249,115,22,0.18)]"
                />
                <figcaption className="text-xs font-medium uppercase tracking-[0.22em] text-[#B45309]/80">
                  AI-generated visual
                </figcaption>
              </figure>
            );
          }

          return (
            <div
              key={`image-text-${index}`}
              className="rounded-[28px] border border-[#F97316]/30 bg-orange-50/50 p-6 text-sm text-[#7C2D12] italic shadow-[inset_0_1px_3px_rgba(0,0,0,0.02)]"
            >
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B45309] mb-2 not-italic">
                Concept Visualization Idea
              </div>
              "{segment.url}"
            </div>
          );
        }

        if (segment.status === "error") {
          return (
            <div
              key={`image-error-${index}`}
              className="rounded-[28px] border border-amber-200/80 bg-white/70 p-4 text-sm text-[#92400E]"
            >
              Visual unavailable for: {segment.prompt}
            </div>
          );
        }

        return (
          <div key={`image-loading-${index}`} className="space-y-3">
            <ImageSkeleton />
            <div className="h-3 w-32 rounded-full bg-white/55" />
          </div>
        );
      })}
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading, pupil, pupilLoading } = useAuth();
  const [query, setQuery] = useState("");
  const [hasMounted, setHasMounted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [response, setResponse] = useState("");
  const resolvedGrade = pupil?.grade || "3";

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted || authLoading || pupilLoading) return;

    if (!user) {
      router.replace("/auth");
      return;
    }

    const resolvedComplete = pupil?.is_complete === true;

    if (!resolvedComplete) {
      router.replace("/onboarding");
    }
  }, [authLoading, hasMounted, pupil?.is_complete, pupilLoading, router, user]);

  if (!hasMounted) {
    return null;
  }

  const handleGenerate = async (input: string) => {
    const trimmed = input.trim();
    if (!trimmed || isGenerating) return;

    setIsGenerating(true);
    setResponse("");
    setQuery("");

    try {
      const apiResponse = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: trimmed, grade: resolvedGrade }),
      });

      if (!apiResponse.ok) {
        const errorBody = await apiResponse.json().catch(() => ({}));
        const baseMessage =
          typeof errorBody.error === "string"
            ? errorBody.error
            : "Something went wrong. Please try again.";
        const details =
          typeof errorBody.details === "string" ? errorBody.details : "";
        const message = details ? `${baseMessage} (${details})` : baseMessage;
        setResponse(message);
        return;
      }

      const data = (await apiResponse.json()) as {
        text?: string;
        finishReason?: string;
      };
      const baseText = data.text || "No response received.";
      const suffix =
        data.finishReason === "length"
          ? "\n\n(Truncated. Ask me to continue.)"
          : "";
      setResponse(`${baseText}${suffix}`);
    } catch {
      setResponse("Network error. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F97316] p-6">
      <div className="absolute left-0 right-0 top-0 z-20 flex h-[56px] items-center justify-between px-8">
        <span className="text-xl font-extrabold tracking-tight text-white">
          Edvay
        </span>
        <button
          type="button"
          aria-label="Open dashboard settings"
          className="rounded-full p-2 text-white/90 transition hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Settings size={22} />
        </button>
      </div>

      <div className="relative mt-[44px] min-h-[calc(100vh-68px)] w-full overflow-hidden rounded-[24px] bg-[#FDF6F0]">
        <RayCluster />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-68px)] w-full max-w-5xl flex-col items-center justify-center px-4 pb-16 pt-20 text-center">
          {!isGenerating && !response && (
            <div className="flex flex-col items-center gap-3 transition-all duration-300">
              <h1 className="text-2xl font-black text-[#F97316]">
                Welcome to Edvay
              </h1>
              <p className="text-sm font-medium text-[#9CA3AF]">
                Ask anything to start learning
              </p>
            </div>
          )}

          {(isGenerating || response) && (
            <div className="w-full max-w-4xl">
              <div className="relative overflow-hidden rounded-[34px] border border-white/60 bg-gradient-to-br from-white/48 via-white/26 to-white/18 p-[1px] shadow-[0_24px_80px_rgba(249,115,22,0.14)] backdrop-blur-3xl">
                <div className="absolute inset-0 rounded-[34px] bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.7),rgba(255,255,255,0.06)_42%,rgba(249,115,22,0.08)_100%)]" />
                <div className="relative rounded-[33px] border border-white/50 bg-white/22 px-6 py-6 text-left md:px-8 md:py-7">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/55 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A3412] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                      Edvay AI Response
                    </div>
                    {isGenerating && (
                      <span className="text-xs font-semibold text-[#B45309]">
                        Generating...
                      </span>
                    )}
                  </div>

                  {isGenerating ? (
                    <div className="space-y-3">
                      <div className="h-3 w-11/12 animate-pulse rounded-full bg-white/65" />
                      <div className="h-3 w-10/12 animate-pulse rounded-full bg-white/55" />
                      <div className="h-3 w-9/12 animate-pulse rounded-full bg-white/45" />
                    </div>
                  ) : (
                    <ResponseSegments responseText={response} />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="absolute left-1/2 top-[22px] z-20 w-[300px] -translate-x-1/2 md:w-[440px]">
        <div
          className="absolute -inset-x-2 -inset-y-2 rounded-full bg-[#F97316]"
          aria-hidden="true"
        />

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{ left: "-22px", top: "22px" }}
          width="14"
          height="14"
          viewBox="0 0 14 14"
        >
          <path d="M 0 0 H 14 V 14 Q 14 0 0 0 Z" fill="#F97316" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{ right: "-22px", top: "22px" }}
          width="14"
          height="14"
          viewBox="0 0 14 14"
        >
          <path d="M 14 0 H 0 V 14 Q 0 0 14 0 Z" fill="#F97316" />
        </svg>

        <form
          className="relative flex items-center gap-2 rounded-full border border-white/40 bg-white/25 px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.15)] backdrop-blur-xl"
          onSubmit={(event) => {
            event.preventDefault();
            handleGenerate(query);
          }}
        >
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask Edvay AI anything..."
            className="w-full bg-transparent px-3 text-sm font-medium text-[#7C2D12] placeholder:text-[#C2410C]/65 focus:outline-none"
            aria-label="Ask Edvay AI"
          />
          <button
            type="button"
            aria-label="Use voice input"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-[#F97316] transition hover:bg-white"
          >
            <Mic size={16} />
          </button>
          <button
            type="submit"
            aria-label="Send message"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#F97316] transition hover:bg-[#FFF7ED] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isGenerating || !query.trim()}
          >
            <SendHorizontal size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
