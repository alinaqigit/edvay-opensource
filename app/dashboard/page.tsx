"use client";

import { useEffect, useMemo, useState } from "react";
import { Mic, SendHorizontal, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

const ORANGE = "#F97316";

function RaysBackground() {
  const rays = useMemo(() => Array.from({ length: 24 }, (_, i) => i * 15), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 1000 800" aria-hidden="true">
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
  const isComplete = useOnboardingStore((state) => state.isComplete);
  const [query, setQuery] = useState("");
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted) return;

    const onboardedFromStorage = window.localStorage.getItem("edvay_onboarded") === "true";
    if (!isComplete && !onboardedFromStorage) {
      router.replace("/onboarding/step-1");
    }
  }, [hasMounted, isComplete, router]);

  if (!hasMounted) {
    return null;
  }

  return (
    <div className="relative min-h-screen bg-[#F97316] p-6">
      <div className="absolute left-0 right-0 top-0 z-20 flex h-[56px] items-center justify-between px-8">
        <span className="text-xl font-extrabold tracking-tight text-white">Edvay</span>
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
          <h1 className="text-2xl font-black text-[#F97316]">Welcome to Edvay</h1>
          <p className="text-sm font-medium text-[#9CA3AF]">Ask anything to start learning</p>
        </div>
      </div>

      <div className="absolute left-1/2 top-[22px] z-20 w-[300px] -translate-x-1/2 md:w-[440px]">
        <div className="absolute -inset-x-2 -inset-y-2 rounded-full bg-[#F97316]" aria-hidden="true" />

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
            setQuery("");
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
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#F97316] transition hover:bg-[#FFF7ED]"
          >
            <SendHorizontal size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}