"use client";

import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle,
  CheckCircle2,
  PlusCircle,
  School,
  Search,
  Zap,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import StepCard from "@/components/onboarding/StepCard";
import { useAuth } from "@/contexts/AuthContext";
import { SCHOOLS, type School as SchoolRecord } from "@/lib/data/schools";
import { useOnboardingStore } from "@/lib/stores/onboardingStore";

const inputClass =
  "w-full rounded-xl border-none bg-[#FFF7ED] px-4 py-3 font-medium text-[#111827] placeholder:text-[#9CA3AF] transition focus:outline-none focus:ring-2 focus:ring-[#F97316]";

const buttonClass =
  "mx-auto mt-6 block w-full max-w-sm rounded-full bg-[#F97316] px-8 py-4 font-bold text-white shadow-[0_4px_16px_rgba(249,115,22,0.35)] transition-all hover:bg-[#EA6C0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF] disabled:shadow-none";

function createSchoolId(name: string, city: string) {
  return `${name}-${city}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

interface SchoolStepProps {
  onSaved?: () => void;
}

export default function SchoolStep({ onSaved }: SchoolStepProps) {
  const { user, supabase, loading: authLoading } = useAuth();
  const age = useOnboardingStore((state) => state.age);
  const grade = useOnboardingStore((state) => state.grade);
  const storedSchoolId = useOnboardingStore((state) => state.schoolId);
  const storedSchoolName = useOnboardingStore((state) => state.schoolName);
  const storedSchoolCity = useOnboardingStore((state) => state.schoolCity);
  const setSchool = useOnboardingStore((state) => state.setSchool);
  const setComplete = useOnboardingStore((state) => state.setComplete);

  const [query, setQuery] = useState(storedSchoolName);
  const [isOpen, setIsOpen] = useState(!storedSchoolId);
  const [selectedSchool, setSelectedSchool] = useState<SchoolRecord | null>(
    storedSchoolId
      ? {
          id: storedSchoolId,
          name: storedSchoolName,
          city: storedSchoolCity,
          province: "",
        }
      : null,
  );
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customSchoolName, setCustomSchoolName] = useState("");
  const [customCity, setCustomCity] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const results = useMemo(() => {
    if (selectedSchool) return [];
    if (query.trim().length < 2) return SCHOOLS.slice(0, 6);

    const lowerQuery = query.trim().toLowerCase();
    const filtered = SCHOOLS.filter(
      (school) =>
        school.name.toLowerCase().includes(lowerQuery) ||
        school.city.toLowerCase().includes(lowerQuery),
    ).slice(0, 6);

    return filtered.length > 0 ? filtered : SCHOOLS.slice(0, 6);
  }, [query, selectedSchool]);

  const chooseSchool = (school: SchoolRecord) => {
    setSelectedSchool(school);
    setQuery(school.name);
    setIsOpen(false);
    setSchool(school.id, school.name, school.city);
  };

  const clearSchool = () => {
    setSelectedSchool(null);
    setQuery("");
    setIsOpen(true);
    setSchool("", "", "");
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const submitCustomSchool = () => {
    const name = customSchoolName.trim();
    const city = customCity.trim();
    if (!name || !city) return;
    const school: SchoolRecord = {
      id: createSchoolId(name, city),
      name,
      city,
      province: "Custom",
    };
    chooseSchool(school);
    setShowCustomForm(false);
    setCustomSchoolName("");
    setCustomCity("");
  };

  const handleComplete = async () => {
    if (!selectedSchool) return;
    if (authLoading) {
      setSaveError("Please wait a moment and try again.");
      return;
    }
    if (!supabase || !user) {
      setSaveError("Please sign in to complete onboarding.");
      return;
    }

    setIsSaving(true);
    setSaveError("");

    const { error } = await supabase.from("pupil").upsert(
      {
        user_id: user.id,
        age: age ?? null,
        grade,
        school_id: selectedSchool.id,
        school_name: selectedSchool.name,
        school_city: selectedSchool.city,
        current_step: 4,
        is_complete: true,
      },
      { onConflict: "user_id" },
    );

    if (error) {
      setSaveError(
        error.message ||
          "Unable to save your onboarding data. Please try again.",
      );
      setIsSaving(false);
      return;
    }

    setComplete();
    localStorage.setItem("edvay_onboarded", "true");
    document.cookie =
      "edvay_onboarded=true; path=/; max-age=31536000; samesite=lax";
    onSaved?.();
    setIsSaving(false);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 mt-8 inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-sm font-bold text-[#F97316]"
      >
        <Check size={14} aria-hidden="true" />
        <School size={16} aria-hidden="true" />
        Last step, promise!
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center text-4xl font-black text-[#111827]"
      >
        Which school do you go to?
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 mt-2 text-center text-base text-[#6B7280]"
      >
        Find your school to connect with your community.
      </motion.p>

      <StepCard className="relative">
        <div className="relative">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
              aria-hidden="true"
            />
            <label htmlFor="school-search" className="sr-only">
              Search your school name
            </label>
            <input
              id="school-search"
              ref={inputRef}
              type="text"
              placeholder="Search your school name..."
              value={query}
              autoFocus
              onChange={(event) => {
                setQuery(event.target.value);
                setIsOpen(true);
                if (selectedSchool) setSelectedSchool(null);
              }}
              onFocus={() => setIsOpen(true)}
              className={`${inputClass} pl-11 pr-11`}
            />
            {selectedSchool && (
              <CheckCircle
                size={18}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#22C55E]"
                aria-hidden="true"
              />
            )}
          </div>

          <AnimatePresence>
            {isOpen && results.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="mt-3 max-h-60 overflow-y-auto rounded-2xl border border-[#F3F4F6] bg-white shadow-lg"
              >
                <div className="border-b border-[#F9FAFB] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                  {query.trim().length < 2
                    ? "Popular schools"
                    : "Matching schools"}
                </div>
                {results.map((school) => (
                  <button
                    key={school.id}
                    type="button"
                    onClick={() => chooseSchool(school)}
                    className="flex w-full cursor-pointer items-center gap-3 border-b border-[#F9FAFB] px-4 py-3 text-left transition-colors duration-100 last:border-0 hover:bg-[#FFF7ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F97316]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED]">
                      <Building2
                        size={18}
                        className="text-[#F97316]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-[#111827]">
                        {school.name}
                      </span>
                      <span className="text-xs text-[#9CA3AF]">
                        {school.city}, {school.province}
                      </span>
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setShowCustomForm(true);
                    setIsOpen(false);
                  }}
                  className="sticky bottom-0 flex w-full cursor-pointer items-center gap-2 rounded-b-2xl border-t border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-sm font-semibold text-[#F97316] transition hover:bg-[#FEF3C7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F97316]"
                >
                  <PlusCircle size={16} aria-hidden="true" />
                  Can&apos;t find your school? Add it
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {selectedSchool && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-3 flex items-center justify-between rounded-xl border border-[#86EFAC] bg-[#F0FDF4] p-4"
            >
              <div className="flex items-center">
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-[#22C55E]"
                  aria-hidden="true"
                />
                <div className="ml-3 flex flex-col">
                  <span className="text-sm font-semibold text-[#111827]">
                    {selectedSchool.name}
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    {selectedSchool.city}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={clearSchool}
                className="min-h-11 rounded-full px-2 text-xs font-semibold text-[#F97316] underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                Change
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showCustomForm && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-4 rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#111827]">
                  Add Your School
                </h2>
                <button
                  type="button"
                  onClick={() => setShowCustomForm(false)}
                  aria-label="Close custom school form"
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-[#9CA3AF] transition hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <label htmlFor="custom-school-name" className="sr-only">
                School name
              </label>
              <input
                id="custom-school-name"
                type="text"
                placeholder="School name"
                value={customSchoolName}
                onChange={(event) => setCustomSchoolName(event.target.value)}
                className={inputClass}
              />
              <label htmlFor="custom-school-city" className="sr-only">
                City
              </label>
              <input
                id="custom-school-city"
                type="text"
                placeholder="City"
                value={customCity}
                onChange={(event) => setCustomCity(event.target.value)}
                className={`${inputClass} mt-2`}
              />
              <button
                type="button"
                onClick={submitCustomSchool}
                disabled={!customSchoolName.trim() || !customCity.trim()}
                className="mt-4 rounded-full bg-[#F97316] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#EA6C0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] disabled:pointer-events-none disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF]"
              >
                <span className="inline-flex items-center gap-1">
                  Submit School
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#FFF7ED] p-3">
          <Zap
            size={18}
            className="shrink-0 text-[#F97316]"
            aria-hidden="true"
          />
          <span className="text-sm text-[#6B7280]">
            Complete setup and earn{" "}
            <span className="font-bold text-[#F97316]">50 XP</span> + unlock
            your first badge!
          </span>
        </div>
      </StepCard>

      <button
        type="button"
        onClick={handleComplete}
        disabled={!selectedSchool || isSaving || authLoading}
        className={buttonClass}
      >
        <span className="inline-flex items-center justify-center gap-2">
          {isSaving ? "Saving..." : "Complete My Setup"}
          <ArrowRight size={18} aria-hidden="true" />
        </span>
      </button>
      {saveError && (
        <p className="mt-3 text-center text-sm text-red-600">{saveError}</p>
      )}
    </>
  );
}
