"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import OnboardingLayout from "@/components/onboarding/OnboardingLayout";
import StepCard from "@/components/onboarding/StepCard";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

const GRADES = [
  {
    grade: "6",
    label: "Grade 6",
    ageRange: "Ages 11-12",
    description: "Foundation concepts",
    emoji: "📘",
    popular: false,
    bg: "bg-blue-50",
  },
  {
    grade: "7",
    label: "Grade 7",
    ageRange: "Ages 12-13",
    description: "Core curriculum",
    emoji: "📗",
    popular: true,
    bg: "bg-orange-50",
  },
  {
    grade: "8",
    label: "Grade 8",
    ageRange: "Ages 13-14",
    description: "Advanced topics",
    emoji: "📙",
    popular: false,
    bg: "bg-purple-50",
  },
];

const buttonClass =
  "mx-auto mt-6 block w-full max-w-sm rounded-full bg-[#F97316] px-8 py-4 font-bold text-white shadow-[0_4px_16px_rgba(249,115,22,0.35)] transition-all hover:bg-[#EA6C0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF] disabled:shadow-none";

export default function GradeStepPage() {
  const router = useRouter();
  const age = useOnboardingStore((state) => state.age);
  const storedGrade = useOnboardingStore((state) => state.grade);
  const setGrade = useOnboardingStore((state) => state.setGrade);
  const nextStep = useOnboardingStore((state) => state.nextStep);
  const prevStep = useOnboardingStore((state) => state.prevStep);
  const [selectedGrade, setSelectedGrade] = useState(storedGrade);

  useEffect(() => {
    if (!age) router.replace("/onboarding/step-2");
  }, [age, router]);

  const handleContinue = () => {
    if (!selectedGrade) return;
    setGrade(selectedGrade);
    nextStep();
    router.push("/onboarding/step-4");
  };

  const handleBack = () => {
    prevStep();
    router.back();
  };

  return (
    <OnboardingLayout step={3} showBack onBack={handleBack}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 mt-8 inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-sm font-bold text-[#F97316]"
      >
        📚 Almost there
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center text-4xl font-black text-[#111827]"
      >
        What class are you in?
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 mt-2 text-center text-base text-[#6B7280]"
      >
        Your lessons will be matched to your curriculum.
      </motion.p>

      <StepCard className="max-w-3xl">
        <div className="flex flex-col gap-4 md:flex-row">
          {GRADES.map((item, index) => {
            const isSelected = selectedGrade === item.grade;
            return (
              <motion.button
                key={item.grade}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedGrade(item.grade)}
                className={`relative flex min-h-56 flex-1 cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  item.popular ? "pt-9" : ""
                } ${
                  isSelected
                    ? "border-[#F97316] bg-[#FFFBF5]"
                    : "border-transparent bg-white"
                }`}
                aria-pressed={isSelected}
              >
                {item.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#F97316] px-3 py-1 text-[11px] font-bold text-white">
                    ⭐ Most Popular
                  </span>
                )}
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
                <span className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${item.bg}`}>
                  {item.emoji}
                </span>
                <span className="text-xl font-black text-[#111827]">{item.label}</span>
                <span className="text-sm text-[#9CA3AF]">{item.ageRange}</span>
                <span className="rounded-lg bg-[#F9FAFB] px-2 py-1 text-xs font-medium text-[#6B7280]">
                  {item.description}
                </span>
              </motion.button>
            );
          })}
        </div>
      </StepCard>

      <button type="button" onClick={handleContinue} disabled={!selectedGrade} className={buttonClass}>
        Continue →
      </button>
    </OnboardingLayout>
  );
}

