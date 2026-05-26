"use client";

import { useEffect, useMemo, useState } from "react";
import { Mic, SendHorizontal, Settings } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

const ORANGE = "#F97316";

function RaysBackground() {
  const rays = useMemo(() => Array.from({ length: 24 }, (_, i) => i * 15), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <svg
        className="h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 1000 800"
        aria-hidden="true"
      >
        {rays.map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x2 = Math.cos(rad) * 1600;
          const y2 = Math.sin(rad) * 1600;
          return (
            <line
              key={angle}
              x1="0"
              y1="0"
              x2={x2}
              y2={y2}
              stroke={ORANGE}
              strokeOpacity="0.04"
              strokeWidth="40"
            />
          );
        })}
      </svg>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading, pupil, pupilLoading } = useAuth();
  const [query, setQuery] = useState("");
  const [hasMounted, setHasMounted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastPrompt, setLastPrompt] = useState("");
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

    setLastPrompt(trimmed);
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
    } catch (error) {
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
        <RaysBackground />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-68px)] w-full max-w-4xl flex-col items-center gap-6 px-6 pb-16 pt-24 text-center">
          <div className="flex flex-col items-center gap-3">
            <h1 className="text-2xl font-black text-[#F97316]">
              Welcome to Edvay
            </h1>
            <p className="text-sm font-medium text-[#9CA3AF]">
              Ask anything to start learning
            </p>
          </div>

          {(isGenerating || response) && (
            <div className="w-full max-w-2xl text-left">
              <div className="rounded-3xl border border-white/45 bg-white/25 p-5 shadow-[0_16px_48px_rgba(0,0,0,0.18)] backdrop-blur-2xl md:p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white/60 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#9A3412]">
                    Edvay AI Response
                  </span>
                  {isGenerating && (
                    <span className="text-xs font-semibold text-[#B45309]">
                      Generating...
                    </span>
                  )}
                </div>

                {lastPrompt && (
                  <p className="mb-3 text-xs font-medium text-[#9A3412]/90">
                    Prompt: {lastPrompt}
                  </p>
                )}

                {isGenerating ? (
                  <div className="space-y-2">
                    <div className="h-3 w-11/12 animate-pulse rounded bg-white/65" />
                    <div className="h-3 w-10/12 animate-pulse rounded bg-white/60" />
                    <div className="h-3 w-8/12 animate-pulse rounded bg-white/55" />
                  </div>
                ) : (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    className="text-sm leading-6 text-[#7C2D12]"
                    components={{
                      h1: ({ ...props }) => (
                        <h1
                          className="mb-3 text-base font-bold text-[#7C2D12]"
                          {...props}
                        />
                      ),
                      h2: ({ ...props }) => (
                        <h2
                          className="mb-3 text-sm font-bold text-[#7C2D12]"
                          {...props}
                        />
                      ),
                      h3: ({ ...props }) => (
                        <h3
                          className="mb-2 text-sm font-semibold text-[#7C2D12]"
                          {...props}
                        />
                      ),
                      p: ({ ...props }) => (
                        <p className="mb-3 last:mb-0" {...props} />
                      ),
                      ul: ({ ...props }) => (
                        <ul className="mb-3 list-disc pl-5" {...props} />
                      ),
                      ol: ({ ...props }) => (
                        <ol className="mb-3 list-decimal pl-5" {...props} />
                      ),
                      li: ({ ...props }) => <li className="mb-1" {...props} />,
                      a: ({ ...props }) => (
                        <a
                          className="font-semibold text-[#9A3412] underline underline-offset-2"
                          {...props}
                        />
                      ),
                      code: ({ ...props }) => (
                        <code
                          className="rounded bg-white/70 px-1 py-0.5 text-xs text-[#7C2D12]"
                          {...props}
                        />
                      ),
                    }}
                  >
                    {response}
                  </ReactMarkdown>
                )}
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
          <path d="M 0 0 H 14 V 14 Q 14 0 0 0 Z" fill={ORANGE} />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{ right: "-22px", top: "22px" }}
          width="14"
          height="14"
          viewBox="0 0 14 14"
        >
          <path d="M 14 0 H 0 V 14 Q 0 0 14 0 Z" fill={ORANGE} />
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
