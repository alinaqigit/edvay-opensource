"use client";

import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

const CONFETTI = [
  { id: 0, position: "left-[4%] top-[2%]", color: "bg-[#F97316]", duration: 2, delay: 0 },
  { id: 1, position: "left-[11%] top-[18%]", color: "bg-[#FED7AA]", duration: 2.4, delay: 0.15 },
  { id: 2, position: "left-[18%] top-[9%]", color: "bg-[#FDBA74]", duration: 2.8, delay: 0.3 },
  { id: 3, position: "left-[25%] top-[28%]", color: "bg-[#FBBF24]", duration: 3.2, delay: 0.45 },
  { id: 4, position: "left-[32%] top-[4%]", color: "bg-[#FB923C]", duration: 3.6, delay: 0.6 },
  { id: 5, position: "left-[39%] top-[22%]", color: "bg-[#F97316]", duration: 2, delay: 0.75 },
  { id: 6, position: "left-[46%] top-[12%]", color: "bg-[#FED7AA]", duration: 2.4, delay: 0.9 },
  { id: 7, position: "left-[53%] top-[31%]", color: "bg-[#FDBA74]", duration: 2.8, delay: 1.05 },
  { id: 8, position: "left-[60%] top-[7%]", color: "bg-[#FBBF24]", duration: 3.2, delay: 1.2 },
  { id: 9, position: "left-[67%] top-[24%]", color: "bg-[#FB923C]", duration: 3.6, delay: 1.35 },
  { id: 10, position: "left-[74%] top-[14%]", color: "bg-[#F97316]", duration: 2, delay: 0 },
  { id: 11, position: "left-[81%] top-[33%]", color: "bg-[#FED7AA]", duration: 2.4, delay: 0.15 },
  { id: 12, position: "left-[88%] top-[6%]", color: "bg-[#FDBA74]", duration: 2.8, delay: 0.3 },
  { id: 13, position: "left-[95%] top-[26%]", color: "bg-[#FBBF24]", duration: 3.2, delay: 0.45 },
  { id: 14, position: "left-[2%] top-[39%]", color: "bg-[#FB923C]", duration: 3.6, delay: 0.6 },
  { id: 15, position: "left-[9%] top-[46%]", color: "bg-[#F97316]", duration: 2, delay: 0.75 },
  { id: 16, position: "left-[16%] top-[34%]", color: "bg-[#FED7AA]", duration: 2.4, delay: 0.9 },
  { id: 17, position: "left-[23%] top-[42%]", color: "bg-[#FDBA74]", duration: 2.8, delay: 1.05 },
  { id: 18, position: "left-[30%] top-[37%]", color: "bg-[#FBBF24]", duration: 3.2, delay: 1.2 },
  { id: 19, position: "left-[37%] top-[45%]", color: "bg-[#FB923C]", duration: 3.6, delay: 1.35 },
  { id: 20, position: "left-[44%] top-[40%]", color: "bg-[#F97316]", duration: 2, delay: 0 },
  { id: 21, position: "left-[51%] top-[47%]", color: "bg-[#FED7AA]", duration: 2.4, delay: 0.15 },
  { id: 22, position: "left-[58%] top-[35%]", color: "bg-[#FDBA74]", duration: 2.8, delay: 0.3 },
  { id: 23, position: "left-[65%] top-[43%]", color: "bg-[#FBBF24]", duration: 3.2, delay: 0.45 },
  { id: 24, position: "left-[72%] top-[38%]", color: "bg-[#FB923C]", duration: 3.6, delay: 0.6 },
  { id: 25, position: "left-[79%] top-[46%]", color: "bg-[#F97316]", duration: 2, delay: 0.75 },
  { id: 26, position: "left-[86%] top-[36%]", color: "bg-[#FED7AA]", duration: 2.4, delay: 0.9 },
  { id: 27, position: "left-[93%] top-[44%]", color: "bg-[#FDBA74]", duration: 2.8, delay: 1.05 },
  { id: 28, position: "left-[6%] top-[11%]", color: "bg-[#FBBF24]", duration: 3.2, delay: 1.2 },
  { id: 29, position: "left-[13%] top-[30%]", color: "bg-[#FB923C]", duration: 3.6, delay: 1.35 },
  { id: 30, position: "left-[20%] top-[17%]", color: "bg-[#F97316]", duration: 2, delay: 0 },
  { id: 31, position: "left-[27%] top-[3%]", color: "bg-[#FED7AA]", duration: 2.4, delay: 0.15 },
  { id: 32, position: "left-[34%] top-[25%]", color: "bg-[#FDBA74]", duration: 2.8, delay: 0.3 },
  { id: 33, position: "left-[41%] top-[15%]", color: "bg-[#FBBF24]", duration: 3.2, delay: 0.45 },
  { id: 34, position: "left-[48%] top-[29%]", color: "bg-[#FB923C]", duration: 3.6, delay: 0.6 },
  { id: 35, position: "left-[55%] top-[19%]", color: "bg-[#F97316]", duration: 2, delay: 0.75 },
  { id: 36, position: "left-[62%] top-[1%]", color: "bg-[#FED7AA]", duration: 2.4, delay: 0.9 },
  { id: 37, position: "left-[69%] top-[21%]", color: "bg-[#FDBA74]", duration: 2.8, delay: 1.05 },
  { id: 38, position: "left-[76%] top-[10%]", color: "bg-[#FBBF24]", duration: 3.2, delay: 1.2 },
  { id: 39, position: "left-[83%] top-[27%]", color: "bg-[#FB923C]", duration: 3.6, delay: 1.35 },
  { id: 40, position: "left-[90%] top-[16%]", color: "bg-[#F97316]", duration: 2, delay: 0 },
  { id: 41, position: "left-[97%] top-[32%]", color: "bg-[#FED7AA]", duration: 2.4, delay: 0.15 },
  { id: 42, position: "left-[1%] top-[23%]", color: "bg-[#FDBA74]", duration: 2.8, delay: 0.3 },
  { id: 43, position: "left-[8%] top-[5%]", color: "bg-[#FBBF24]", duration: 3.2, delay: 0.45 },
  { id: 44, position: "left-[15%] top-[41%]", color: "bg-[#FB923C]", duration: 3.6, delay: 0.6 },
  { id: 45, position: "left-[22%] top-[20%]", color: "bg-[#F97316]", duration: 2, delay: 0.75 },
  { id: 46, position: "left-[29%] top-[8%]", color: "bg-[#FED7AA]", duration: 2.4, delay: 0.9 },
  { id: 47, position: "left-[36%] top-[33%]", color: "bg-[#FDBA74]", duration: 2.8, delay: 1.05 },
  { id: 48, position: "left-[43%] top-[13%]", color: "bg-[#FBBF24]", duration: 3.2, delay: 1.2 },
  { id: 49, position: "left-[50%] top-[30%]", color: "bg-[#FB923C]", duration: 3.6, delay: 1.35 },
];

function ConfettiLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {CONFETTI.map((piece) => {
        const shape = piece.id % 3;
        const shapeClass =
          shape === 0
            ? "h-3 w-3 rounded-full"
            : shape === 1
              ? "h-4 w-2 rotate-12 rounded-sm"
              : "h-3 w-3 rotate-45 rounded-sm";
        return (
          <motion.span
            key={piece.id}
            initial={{ opacity: 0, y: -20, rotate: 0 }}
            animate={{ opacity: [0, 1, 1, 0], y: [0, 100, 200, 300], rotate: [0, 180, 360] }}
            transition={{
              duration: piece.duration,
              delay: piece.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className={`absolute ${piece.position} ${piece.color} ${shapeClass}`}
          />
        );
      })}
    </div>
  );
}

export default function OnboardingCompletePage() {
  const router = useRouter();
  const name = useOnboardingStore((state) => state.name);
  const isComplete = useOnboardingStore((state) => state.isComplete);

  useEffect(() => {
    if (!isComplete) {
      router.replace("/onboarding/step-4");
      return;
    }

    const timer = window.setTimeout(() => {
      router.push("/dashboard");
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [isComplete, router]);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FDF6F0] px-6">
      <ConfettiLayer />
      <div className="relative z-10 w-full max-w-lg text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{
            scale: {
              delay: 0.15,
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            },
            type: "spring",
            stiffness: 200,
            damping: 12,
          }}
          className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-[radial-gradient(circle_at_center,#F97316,#EA6C0A)] text-5xl shadow-[0_0_0_8px_rgba(249,115,22,0.2),0_0_0_16px_rgba(249,115,22,0.1)]"
        >
          🚀
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center text-4xl font-black text-[#111827]"
        >
          You&apos;re all set, <span className="text-[#F97316]">{name || "friend"}</span>! 🎉
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-3 text-center text-lg text-[#6B7280]"
        >
          Your personalised learning journey starts now.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mx-auto mt-8 w-full max-w-sm rounded-2xl bg-white p-6 shadow-md"
        >
          <h2 className="mb-4 text-center text-sm font-bold uppercase tracking-wider text-[#9CA3AF]">
            You&apos;ve earned
          </h2>
          <div className="grid grid-cols-3 divide-x divide-[#F3F4F6]">
            {[
              { emoji: "⚡", value: "50", label: "XP Earned" },
              { emoji: "🎯", value: "1", label: "Badge" },
              { emoji: "⭐", value: "1", label: "Level" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center py-2">
                <span className="mb-1 text-2xl">{stat.emoji}</span>
                <span className="text-2xl font-black text-[#111827]">{stat.value}</span>
                <span className="text-center text-xs text-[#9CA3AF]">{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-[#F3F4F6] pt-4">
            <div className="mb-2 flex justify-between text-xs text-[#9CA3AF]">
              <span>Level 1</span>
              <span>50 / 500 XP</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-[#FEE2E2]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 0.1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="h-full origin-left rounded-full bg-[#F97316]"
              />
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col items-center gap-2">
          <div className="relative h-10 w-10">
            <svg viewBox="0 0 40 40" className="h-10 w-10 -rotate-90">
              <circle cx="20" cy="20" r="17" stroke="#FED7AA" strokeWidth="3" fill="none" />
              <motion.circle
                cx="20"
                cy="20"
                r="17"
                stroke="#F97316"
                strokeWidth="3"
                fill="none"
                strokeDasharray="107"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: 107 }}
                transition={{ duration: 3, ease: "linear" }}
              />
            </svg>
            <ArrowRight
              size={14}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#F97316]"
              aria-hidden="true"
            />
          </div>
          <p className="text-center text-xs text-[#9CA3AF]">Taking you to your dashboard...</p>
        </div>

        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className="mt-4 rounded-full bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_16px_rgba(249,115,22,0.35)] transition hover:bg-[#EA6C0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
        >
          Go to Dashboard →
        </button>
      </div>
    </section>
  );
}
