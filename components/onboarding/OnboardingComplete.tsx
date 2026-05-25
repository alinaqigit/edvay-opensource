"use client";

import { useEffect } from "react";
import { ArrowRight, Rocket, Star, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

const CONFETTI_POSITIONS = [
  "left-[4%] top-[2%]",
  "left-[11%] top-[18%]",
  "left-[18%] top-[9%]",
  "left-[25%] top-[28%]",
  "left-[32%] top-[4%]",
  "left-[39%] top-[22%]",
  "left-[46%] top-[12%]",
  "left-[53%] top-[31%]",
  "left-[60%] top-[7%]",
  "left-[67%] top-[24%]",
  "left-[74%] top-[14%]",
  "left-[81%] top-[33%]",
  "left-[88%] top-[6%]",
  "left-[95%] top-[26%]",
  "left-[2%] top-[39%]",
  "left-[9%] top-[46%]",
  "left-[16%] top-[34%]",
  "left-[23%] top-[42%]",
  "left-[30%] top-[37%]",
  "left-[37%] top-[45%]",
  "left-[44%] top-[40%]",
  "left-[51%] top-[47%]",
  "left-[58%] top-[35%]",
  "left-[65%] top-[43%]",
  "left-[72%] top-[38%]",
  "left-[79%] top-[46%]",
  "left-[86%] top-[36%]",
  "left-[93%] top-[44%]",
  "left-[6%] top-[11%]",
  "left-[13%] top-[30%]",
  "left-[20%] top-[17%]",
  "left-[27%] top-[3%]",
  "left-[34%] top-[25%]",
  "left-[41%] top-[15%]",
  "left-[48%] top-[29%]",
  "left-[55%] top-[19%]",
  "left-[62%] top-[1%]",
  "left-[69%] top-[21%]",
  "left-[76%] top-[10%]",
  "left-[83%] top-[27%]",
  "left-[90%] top-[16%]",
  "left-[97%] top-[32%]",
  "left-[1%] top-[23%]",
  "left-[8%] top-[5%]",
  "left-[15%] top-[41%]",
  "left-[22%] top-[20%]",
  "left-[29%] top-[8%]",
  "left-[36%] top-[33%]",
  "left-[43%] top-[13%]",
  "left-[50%] top-[30%]",
];

const CONFETTI_COLORS = [
  "bg-[#F97316]",
  "bg-[#FED7AA]",
  "bg-[#FDBA74]",
  "bg-[#FBBF24]",
  "bg-[#FB923C]",
];

function ConfettiLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {CONFETTI_POSITIONS.map((position, index) => {
        const shape = index % 3;
        const shapeClass =
          shape === 0
            ? "h-3 w-3 rounded-full"
            : shape === 1
              ? "h-4 w-2 rotate-12 rounded-sm"
              : "h-3 w-3 rotate-45 rounded-sm";
        return (
          <motion.span
            key={position}
            initial={{ opacity: 0, y: -20, rotate: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: [0, 100, 200, 300],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 2 + (index % 5) * 0.4,
              delay: (index % 10) * 0.15,
              repeat: Infinity,
              ease: "linear",
            }}
            className={`absolute ${position} ${CONFETTI_COLORS[index % CONFETTI_COLORS.length]} ${shapeClass}`}
          />
        );
      })}
    </div>
  );
}

export default function OnboardingComplete() {
  const router = useRouter();
  const name = useOnboardingStore((state) => state.name);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      router.push("/dashboard");
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [router]);

  const rewards = [
    {
      icon: <Zap size={24} className="text-[#F97316]" aria-hidden="true" />,
      value: "50",
      label: "XP Earned",
    },
    {
      icon: <Target size={24} className="text-[#F97316]" aria-hidden="true" />,
      value: "1",
      label: "Badge",
    },
    {
      icon: <Star size={24} className="text-[#F97316]" aria-hidden="true" />,
      value: "1",
      label: "Level",
    },
  ];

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
          className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-[radial-gradient(circle_at_center,#F97316,#EA6C0A)] shadow-[0_0_0_8px_rgba(249,115,22,0.2),0_0_0_16px_rgba(249,115,22,0.1)]"
        >
          <Rocket size={52} className="text-white" aria-hidden="true" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center text-4xl font-black text-[#111827]"
        >
          You&apos;re all set,{" "}
          <span className="text-[#F97316]">{name || "friend"}</span>!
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
            {rewards.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center py-2">
                <span className="mb-1 flex h-8 w-8 items-center justify-center">
                  {stat.icon}
                </span>
                <span className="text-2xl font-black text-[#111827]">
                  {stat.value}
                </span>
                <span className="text-center text-xs text-[#9CA3AF]">
                  {stat.label}
                </span>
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
              <circle
                cx="20"
                cy="20"
                r="17"
                stroke="#FED7AA"
                strokeWidth="3"
                fill="none"
              />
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
          <p className="text-center text-xs text-[#9CA3AF]">
            Taking you to your dashboard...
          </p>
        </div>

        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className="mt-4 rounded-full bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_16px_rgba(249,115,22,0.35)] transition hover:bg-[#EA6C0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
        >
          <span className="inline-flex items-center justify-center gap-2">
            Go to Dashboard
            <ArrowRight size={16} aria-hidden="true" />
          </span>
        </button>
      </div>
    </section>
  );
}
