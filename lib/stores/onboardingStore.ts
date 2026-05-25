import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface OnboardingState {
  name: string;
  age: number | null;
  grade: string;
  schoolId: string;
  schoolName: string;
  schoolCity: string;
  currentStep: number;
  isComplete: boolean;
  setName: (name: string) => void;
  setAge: (age: number) => void;
  setGrade: (grade: string) => void;
  setSchool: (id: string, name: string, city: string) => void;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setComplete: () => void;
  reset: () => void;
}

const initialState = {
  name: "",
  age: null,
  grade: "",
  schoolId: "",
  schoolName: "",
  schoolCity: "",
  currentStep: 1,
  isComplete: false,
};

export const useOnboardingStore = create<OnboardingState>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setName: (name) => set({ name }),
        setAge: (age) => set({ age }),
        setGrade: (grade) => set({ grade }),
        setSchool: (schoolId, schoolName, schoolCity) =>
          set({ schoolId, schoolName, schoolCity }),
        setStep: (step) =>
          set({ currentStep: Math.min(Math.max(step, 1), 4) }),
        nextStep: () =>
          set((state) => ({ currentStep: Math.min(state.currentStep + 1, 4) })),
        prevStep: () =>
          set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),
        setComplete: () => set({ isComplete: true, currentStep: 4 }),
        reset: () => set(initialState),
      }),
      {
        name: "edvay_onboarding",
      },
    ),
    { name: "edvay_onboarding" },
  ),
);

