"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Cake, Check, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import OnboardingLayout from "@/components/onboarding/OnboardingLayout";
import StepCard from "@/components/onboarding/StepCard";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

const AGES = [
  { age: 11, year: "Year 7" },
  { age: 12, year: "Year 8" },
  { age: 13, year: "Year 9" },
  { age: 14, year: "Year 10" },
  { age: 15, year: "Year 11" },
  { age: 16, year: "Year 12" },
  { age: 17, year: "Year 13" },
  { age: 18, year: "Year 13+" },
];

const buttonClass =
  "mx-auto mt-6 block w-full max-w-sm rounded-full bg-[#F97316] px-8 py-4 font-bold text-white shadow-[0_4px_16px_rgba(249,115,22,0.35)] transition-all hover:bg-[#EA6C0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF] disabled:shadow-none";

export default function AgeStepPage() {
  const router = useRouter();
  const name = useOnboardingStore((state) => state.name);
  const storedAge = useOnboardingStore((state) => state.age);
  const setAge = useOnboardingStore((state) => state.setAge);
  const nextStep = useOnboardingStore((state) => state.nextStep);
  const prevStep = useOnboardingStore((state) => state.prevStep);
  const [selectedAge, setSelectedAge] = useState<number | null>(storedAge);

  useEffect(() => {
    if (!name) router.replace("/onboarding/step-1");
  }, [name, router]);

  const handleContinue = () => {
    if (selectedAge === null) return;
    setAge(selectedAge);
    nextStep();
    router.push("/onboarding/step-3");
  };

  const handleBack = () => {
    prevStep();
    router.back();
  };

  return (
    <OnboardingLayout step={2} showBack onBack={handleBack}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 mt-8 inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-sm font-bold text-[#F97316]"
      >
        <Cake size={16} aria-hidden="true" />
        Good to meet you, {name || "friend"}!
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center text-4xl font-black text-[#111827]"
      >
        How old are you?
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 mt-2 text-center text-base text-[#6B7280]"
      >
        We match your content to your age group.
      </motion.p>

      <StepCard>
        <div className="grid grid-cols-4 gap-3">
          {AGES.map((item, index) => {
            const isSelected = selectedAge === item.age;
            return (
              <motion.button
                key={item.age}
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedAge(item.age)}
                className={`relative flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 px-2 py-4 shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  isSelected
                    ? "border-[#F97316] bg-[#FFF7ED]"
                    : "border-transparent bg-white hover:border-[#FED7AA] hover:shadow-md"
                }`}
                aria-pressed={isSelected}
              >
                {isSelected && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring" }}
                    className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#F97316]"
                  >
                    <Check size={12} className="text-white" aria-hidden="true" />
                  </motion.span>
                )}
                <span className={`text-2xl font-black ${isSelected ? "text-[#F97316]" : "text-[#111827]"}`}>
                  {item.age}
                </span>
                <span className="text-center text-[10px] text-[#9CA3AF]">{item.year}</span>
              </motion.button>
            );
          })}
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#FFF7ED] p-3 text-xs text-[#6B7280]">
          <Lightbulb size={16} className="mt-0.5 shrink-0 text-[#F97316]" aria-hidden="true" />
          <p>Students your age complete 3x more lessons on Edvay!</p>
        </div>
      </StepCard>

      <button type="button" onClick={handleContinue} disabled={selectedAge === null} className={buttonClass}>
        <span className="inline-flex items-center justify-center gap-2">
          Continue
          <ArrowRight size={18} aria-hidden="true" />
        </span>
      </button>
    </OnboardingLayout>
  );
}

