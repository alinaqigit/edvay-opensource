"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import OnboardingLayout from "@/components/onboarding/OnboardingLayout";
import StepCard from "@/components/onboarding/StepCard";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

const GRADES = [
  { grade: "2", label: "Grade 2", ageRange: "Ages 7-8", description: "Early skills", bg: "bg-sky-50", iconColor: "text-sky-500" },
  { grade: "3", label: "Grade 3", ageRange: "Ages 8-9", description: "Growing confidence", bg: "bg-emerald-50", iconColor: "text-emerald-500" },
  { grade: "4", label: "Grade 4", ageRange: "Ages 9-10", description: "Core practice", bg: "bg-amber-50", iconColor: "text-amber-500" },
  { grade: "5", label: "Grade 5", ageRange: "Ages 10-11", description: "Skill building", bg: "bg-rose-50", iconColor: "text-rose-500" },
  { grade: "6", label: "Grade 6", ageRange: "Ages 11-12", description: "Foundation concepts", bg: "bg-blue-50", iconColor: "text-blue-500" },
  { grade: "7", label: "Grade 7", ageRange: "Ages 12-13", description: "Core curriculum", bg: "bg-orange-50", iconColor: "text-[#F97316]", popular: true },
  { grade: "8", label: "Grade 8", ageRange: "Ages 13-14", description: "Advanced topics", bg: "bg-purple-50", iconColor: "text-purple-500" },
  { grade: "9", label: "Grade 9", ageRange: "Ages 14-15", description: "Exam readiness", bg: "bg-indigo-50", iconColor: "text-indigo-500" },
  { grade: "10", label: "Grade 10", ageRange: "Ages 15-16", description: "Board prep", bg: "bg-teal-50", iconColor: "text-teal-500" },
];

const buttonClass =
  "mx-auto mt-6 block w-full max-w-sm rounded-full bg-[#F97316] px-8 py-4 font-bold text-white shadow-[0_4px_16px_rgba(249,115,22,0.35)] transition-all hover:bg-[#EA6C0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF] disabled:shadow-none";

export default function GradeStepPage() {
  const router = useRouter();
  const sliderRef = useRef<HTMLDivElement>(null);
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

  const scrollGrades = (direction: "left" | "right") => {
    sliderRef.current?.scrollBy({
      left: direction === "left" ? -240 : 240,
      behavior: "smooth",
    });
  };

  return (
    <OnboardingLayout step={3} showBack onBack={handleBack}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 mt-8 inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-sm font-bold text-[#F97316]"
      >
        <BookOpen size={16} aria-hidden="true" />
        Almost there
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

      <StepCard className="max-w-4xl overflow-hidden">
        <div className="mb-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => scrollGrades("left")}
            aria-label="Scroll grades left"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF7ED] text-[#F97316] transition hover:bg-[#FED7AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollGrades("right")}
            aria-label="Scroll grades right"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF7ED] text-[#F97316] transition hover:bg-[#FED7AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <div
          ref={sliderRef}
          className="flex snap-x gap-4 overflow-x-auto scroll-smooth pb-3"
          aria-label="Grade slider"
        >
          {GRADES.map((item, index) => {
            const isSelected = selectedGrade === item.grade;
            return (
              <motion.button
                key={item.grade}
                type="button"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedGrade(item.grade)}
                className={`relative flex min-h-56 min-w-[185px] snap-start cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 p-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] sm:min-w-[210px] ${
                  item.popular ? "pt-9" : ""
                } ${
                  isSelected
                    ? "border-[#F97316] bg-[#FFFBF5]"
                    : "border-transparent bg-white"
                }`}
                aria-pressed={isSelected}
              >
                {item.popular && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[#F97316] px-3 py-1 text-[11px] font-bold text-white">
                    <Star size={11} aria-hidden="true" />
                    Most Popular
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
                <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.bg}`}>
                  <BookOpen size={30} className={item.iconColor} aria-hidden="true" />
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
        <span className="inline-flex items-center justify-center gap-2">
          Continue
          <ArrowRight size={18} aria-hidden="true" />
        </span>
      </button>
    </OnboardingLayout>
  );
}

