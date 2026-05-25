"use client";

import { JSX, useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import ConfirmEmail from "@/components/confirmEmail/ConfirmEmail";
import OnboardingLayout from "@/components/onboarding/OnboardingLayout";
import OnboardingComplete from "@/components/onboarding/OnboardingComplete";
import NameStep from "@/components/onboarding/steps/NameStep";
import AgeStep from "@/components/onboarding/steps/AgeStep";
import GradeStep from "@/components/onboarding/steps/GradeStep";
import SchoolStep from "@/components/onboarding/steps/SchoolStep";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

const STEP_COMPONENTS: Record<number, () => JSX.Element> = {
  1: NameStep,
  2: AgeStep,
  3: GradeStep,
  4: SchoolStep,
};

export default function OnboardingPage() {
  const { user, loading } = useAuth();
  const [pendingConfirmation, setPendingConfirmation] = useState(false);
  const isEmailConfirmed = !!(user?.email_confirmed_at || user?.confirmed_at);

  const name = useOnboardingStore((state) => state.name);
  const age = useOnboardingStore((state) => state.age);
  const grade = useOnboardingStore((state) => state.grade);
  const schoolId = useOnboardingStore((state) => state.schoolId);
  const currentStep = useOnboardingStore((state) => state.currentStep);
  const isComplete = useOnboardingStore((state) => state.isComplete);
  const prevStep = useOnboardingStore((state) => state.prevStep);
  const setStep = useOnboardingStore((state) => state.setStep);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setPendingConfirmation(
      localStorage.getItem("edvay_pending_confirmation") === "true",
    );
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (user && isEmailConfirmed) {
      localStorage.removeItem("edvay_pending_confirmation");
      setPendingConfirmation(false);
    }
  }, [user, isEmailConfirmed]);

  const maxAllowedStep = !name ? 1 : !age ? 2 : !grade ? 3 : 4;
  const effectiveStep = Math.min(Math.max(currentStep, 1), maxAllowedStep);

  useEffect(() => {
    if (currentStep !== effectiveStep) {
      setStep(effectiveStep);
    }
  }, [currentStep, effectiveStep, setStep]);

  if (!loading && !isEmailConfirmed && (user || pendingConfirmation)) {
    return <ConfirmEmail />;
  }

  if (isComplete) {
    return <OnboardingComplete />;
  }

  const StepComponent = STEP_COMPONENTS[effectiveStep] ?? NameStep;

  return (
    <OnboardingLayout
      step={effectiveStep}
      showBack={effectiveStep > 1}
      onBack={() => prevStep()}
    >
      <StepComponent />
    </OnboardingLayout>
  );
}
