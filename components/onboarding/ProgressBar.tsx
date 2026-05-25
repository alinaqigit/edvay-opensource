"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex w-full gap-2" aria-label={`Step ${currentStep} of ${totalSteps}`}>
        {Array.from({ length: totalSteps }, (_, index) => {
          const step = index + 1;
          return (
            <motion.div
              layout
              key={step}
              className={`h-2 flex-1 rounded-full ${
                currentStep >= step ? "bg-[#F97316]" : "bg-[#FED7AA]"
              }`}
            />
          );
        })}
      </div>
      <p className="mt-2 text-center text-xs text-[#9CA3AF]">
        Step {currentStep} of {totalSteps}
      </p>
    </div>
  );
}

