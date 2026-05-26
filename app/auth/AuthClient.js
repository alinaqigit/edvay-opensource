"use client";

import { Suspense } from "react";
import AuthSection from "../../components/auth/AuthSection";
import { useAuth } from "../../contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function AuthContent() {
  const { isAuthenticated, loading, user, pupil, pupilLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading || pupilLoading || !isAuthenticated || !user) return;

    const hasCompletedOnboarding = pupil?.is_complete === true;
    router.replace(hasCompletedOnboarding ? "/dashboard" : "/onboarding");
  }, [
    isAuthenticated,
    loading,
    pupil?.is_complete,
    pupilLoading,
    router,
    user,
  ]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-orange-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  return <AuthSection />;
}

export default function AuthClient() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center bg-orange-50">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-slate-600">Loading...</p>
          </div>
        </div>
      }
    >
      <AuthContent />
    </Suspense>
  );
}
