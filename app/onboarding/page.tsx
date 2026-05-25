"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import ConfirmEmail from "@/components/confirmEmail/ConfirmEmail";
import OnboardingLayout from "@/components/onboarding/OnboardingLayout";
import OnboardingComplete from "@/components/onboarding/OnboardingComplete";
import NameStep from "@/components/onboarding/steps/NameStep";
import AgeStep from "@/components/onboarding/steps/AgeStep";
import GradeStep from "@/components/onboarding/steps/GradeStep";
import SchoolStep from "@/components/onboarding/steps/SchoolStep";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

export default function OnboardingPage() {
  const { user, supabase, loading: authLoading } = useAuth();
  const [pendingConfirmation, setPendingConfirmation] = useState(false);
  const isEmailConfirmed = !!(user?.email_confirmed_at || user?.confirmed_at);
  const [dbComplete, setDbComplete] = useState<boolean | null>(null);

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

  useEffect(() => {
    if (authLoading || !user || !supabase) return;

    const loadOnboardingStatus = async () => {
      const { data, error } = await supabase
        .from("pupil")
        .select("is_complete")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error) {
        setDbComplete(null);
        return;
      }

      const completed = !!data?.is_complete;
      setDbComplete(completed);

      if (!completed && typeof window !== "undefined") {
        localStorage.removeItem("edvay_onboarded");
      }
    };

    loadOnboardingStatus();
  }, [authLoading, supabase, user]);

  const maxAllowedStep = !name ? 1 : !age ? 2 : !grade ? 3 : 4;
  const effectiveStep = Math.min(Math.max(currentStep, 1), maxAllowedStep);

  useEffect(() => {
    if (currentStep !== effectiveStep) {
      setStep(effectiveStep);
    }
  }, [currentStep, effectiveStep, setStep]);

  if (!authLoading && !isEmailConfirmed && (user || pendingConfirmation)) {
    return <ConfirmEmail />;
  }

  const resolvedComplete = user ? dbComplete === true : isComplete;

  if (resolvedComplete) {
    return <OnboardingComplete />;
  }

  let content = <NameStep />;

  if (effectiveStep === 2) {
    content = <AgeStep />;
  } else if (effectiveStep === 3) {
    content = <GradeStep />;
  } else if (effectiveStep === 4) {
    content = <SchoolStep onSaved={() => setDbComplete(true)} />;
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
