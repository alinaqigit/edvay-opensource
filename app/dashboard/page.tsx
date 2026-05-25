"use client";

import { useEffect, useMemo, useState } from "react";
import { Mic, SendHorizontal, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

const ORANGE = "#F97316";

function generateMockResponse(prompt: string): string {
  const cleanPrompt = prompt.trim();
  if (!cleanPrompt) {
    return "Ask a question to get a personalized explanation, examples, and practice tasks.";
  }

  return `Here is a quick explanation for: \"${cleanPrompt}\"\n\n1. Core idea: Break the topic into small, clear parts.\n2. Simple example: Apply it to a real-life case.\n3. Practice step: Solve one easy question, then one challenge question.\n\nWant me to turn this into a 15-minute study plan?`;
}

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
  const { user, supabase, loading: authLoading } = useAuth();
  const isComplete = useOnboardingStore((state) => state.isComplete);
  const [dbComplete, setDbComplete] = useState<boolean | null>(null);
  const [query, setQuery] = useState("");
  const [hasMounted, setHasMounted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastPrompt, setLastPrompt] = useState("");
  const [response, setResponse] = useState("");

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted || authLoading || !user || !supabase) return;

    const loadOnboardingStatus = async () => {
      const { data, error } = await supabase
        .from("pupil")
        .select("is_complete")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error) {
        setDbComplete(null);
        return;
      }

      setDbComplete(!!data?.is_complete);
    };

    loadOnboardingStatus();
  }, [authLoading, hasMounted, supabase, user]);

  useEffect(() => {
    if (!hasMounted) return;

    const onboardedFromStorage =
      window.localStorage.getItem("edvay_onboarded") === "true";
    const localComplete = isComplete || onboardedFromStorage;
    const resolvedComplete = dbComplete ?? localComplete;

    if (!resolvedComplete) {
      router.replace("/onboarding");
    }
  }, [dbComplete, hasMounted, isComplete, router]);

  if (!hasMounted) {
    return null;
  }

  const handleGenerate = (input: string) => {
    const trimmed = input.trim();
    if (!trimmed || isGenerating) return;

    setLastPrompt(trimmed);
    setIsGenerating(true);

    window.setTimeout(() => {
      setResponse(generateMockResponse(trimmed));
      setIsGenerating(false);
    }, 650);

    setQuery("");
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
        <div className="relative z-10 flex min-h-[calc(100vh-68px)] flex-col items-center justify-center gap-3 px-6 text-center">
          <h1 className="text-2xl font-black text-[#F97316]">
            Welcome to Edvay
          </h1>
          <p className="text-sm font-medium text-[#9CA3AF]">
            Ask anything to start learning
          </p>
        </div>
      </div>

      {(isGenerating || response) && (
        <div className="absolute left-1/2 top-[108px] z-30 w-[92%] max-w-2xl -translate-x-1/2">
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
              <p className="whitespace-pre-line text-sm leading-6 text-[#7C2D12]">
                {response}
              </p>
            )}
          </div>
        </div>
      )}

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
