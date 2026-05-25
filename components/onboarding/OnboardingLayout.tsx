"use client";

import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import ProgressBar from "./ProgressBar";

interface OnboardingLayoutProps {
  children: ReactNode;
  step: number;
  showBack?: boolean;
  onBack?: () => void;
}

function DecorativeStar({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 256 256"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M128 8l22.7 55.5 51.2-21.3-21.3 51.2L236 116l-55.4 22.7 21.3 51.2-51.2-21.3L128 224l-22.7-55.4-51.2 21.3 21.3-51.2L20 116l55.4-22.6-21.3-51.2 51.2 21.3L128 8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function OnboardingLayout({
  children,
  step,
  showBack = false,
  onBack,
}: OnboardingLayoutProps) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FDF6F0]">
      <DecorativeStar className="pointer-events-none absolute right-0 top-0 h-48 w-48 translate-x-1/4 -translate-y-1/4 text-[#F97316] opacity-[0.08]" />
      <DecorativeStar className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 -translate-x-1/4 translate-y-1/4 text-[#F97316] opacity-[0.08]" />
      {showBack && (
        <button
          type="button"
          onClick={onBack}
          className="absolute left-6 top-6 z-20 inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-[#9CA3AF] transition hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
        >
          <ChevronLeft size={16} aria-hidden="true" />
          Back
        </button>
      )}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12">
        <ProgressBar currentStep={step} totalSteps={4} />
        {children}
      </div>
    </section>
  );
}

