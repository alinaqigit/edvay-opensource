"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Hand, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import OnboardingLayout from "@/components/onboarding/OnboardingLayout";
import StepCard from "@/components/onboarding/StepCard";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

const inputClass =
  "w-full rounded-xl border-none bg-[#FFF7ED] px-4 py-3 text-center text-lg font-semibold text-[#111827] placeholder:text-[#9CA3AF] transition focus:outline-none focus:ring-2 focus:ring-[#F97316]";

const buttonClass =
  "mx-auto mt-6 block w-full max-w-sm rounded-full bg-[#F97316] px-8 py-4 font-bold text-white shadow-[0_4px_16px_rgba(249,115,22,0.35)] transition-all hover:bg-[#EA6C0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF] disabled:shadow-none";

export default function NameStepPage() {
  const router = useRouter();
  const storedName = useOnboardingStore((state) => state.name);
  const setName = useOnboardingStore((state) => state.setName);
  const nextStep = useOnboardingStore((state) => state.nextStep);
  const [name, setLocalName] = useState(storedName);

  useEffect(() => {
    setLocalName(storedName);
  }, [storedName]);

  const trimmedName = name.trim();
  const isValid = trimmedName.length >= 2;
  const avatarLetter = useMemo(
    () => (trimmedName ? trimmedName.charAt(0).toUpperCase() : "?"),
    [trimmedName],
  );

  const handleContinue = () => {
    if (!isValid) return;
    setName(trimmedName);
    nextStep();
    router.push("/onboarding/step-2");
  };

  return (
    <OnboardingLayout step={1}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 mt-8 inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-sm font-bold text-[#F97316]"
      >
        <Hand size={16} aria-hidden="true" />
        Let&apos;s get started
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center text-4xl font-black text-[#111827]"
      >
        What&apos;s your name?
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 mt-2 text-center text-base text-[#6B7280]"
      >
        We&apos;ll use this to personalise everything.
      </motion.p>

      <StepCard>
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#F97316] text-4xl font-black text-white ring-4 ring-[#FED7AA] ring-offset-4 ring-offset-white">
          <AnimatePresence mode="wait">
            <motion.span
              key={avatarLetter}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, type: "spring" }}
            >
              {avatarLetter}
            </motion.span>
          </AnimatePresence>
        </div>
        <label htmlFor="student-name" className="sr-only">
          Your first name
        </label>
        <input
          id="student-name"
          type="text"
          placeholder="Your first name..."
          maxLength={30}
          autoFocus
          value={name}
          onChange={(event) => setLocalName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") handleContinue();
          }}
          className={inputClass}
        />
        <p className="mt-1 text-right text-xs text-[#9CA3AF]">{name.length} / 30</p>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-[#9CA3AF]">
          <Zap size={14} className="text-[#F97316]" aria-hidden="true" />
          Completing setup earns you 50 XP
        </p>
      </StepCard>

      <button type="button" onClick={handleContinue} disabled={!isValid} className={buttonClass}>
        <span className="inline-flex items-center justify-center gap-2">
          Continue
          <ArrowRight size={18} aria-hidden="true" />
        </span>
      </button>
    </OnboardingLayout>
  );
}

