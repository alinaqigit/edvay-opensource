"use client";

import { useEffect, useState } from "react";
import OnboardingLayout from "@/components/onboarding/OnboardingLayout";
import OnboardingComplete from "@/components/onboarding/OnboardingComplete";
import NameStep from "@/components/onboarding/steps/NameStep";
import AgeStep from "@/components/onboarding/steps/AgeStep";
import GradeStep from "@/components/onboarding/steps/GradeStep";
import SchoolStep from "@/components/onboarding/steps/SchoolStep";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

export default function OnboardingPage() {
  const [forceComplete, setForceComplete] = useState(false);

  const name = useOnboardingStore((state) => state.name);
  const age = useOnboardingStore((state) => state.age);
  const grade = useOnboardingStore((state) => state.grade);
  const schoolId = useOnboardingStore((state) => state.schoolId);
  const currentStep = useOnboardingStore((state) => state.currentStep);
  const isComplete = useOnboardingStore((state) => state.isComplete);
  const prevStep = useOnboardingStore((state) => state.prevStep);
  const setStep = useOnboardingStore((state) => state.setStep);

  const maxAllowedStep = !name ? 1 : !age ? 2 : !grade ? 3 : 4;
  const effectiveStep = Math.min(Math.max(currentStep, 1), maxAllowedStep);

  useEffect(() => {
    if (currentStep !== effectiveStep) {
      setStep(effectiveStep);
    }
  }, [currentStep, effectiveStep, setStep]);

  const resolvedComplete = forceComplete || isComplete;

  if (resolvedComplete) {
    return <OnboardingComplete />;
  }

  let content = <NameStep />;

  if (effectiveStep === 2) {
    content = <AgeStep />;
  } else if (effectiveStep === 3) {
    content = <GradeStep />;
  } else if (effectiveStep === 4) {
    content = <SchoolStep onSaved={() => setForceComplete(true)} />;
  }

  return (
    <OnboardingLayout
      step={effectiveStep}
      showBack={effectiveStep > 1}
      onBack={() => prevStep()}
    >
      {content}
    </OnboardingLayout>
  );
}
