"use client";

import React, { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { isValidEmail, isPasswordStrongEnough } from "../../lib/validation";
import { useAuth } from "../../contexts/AuthContext";
import ConfirmEmail from "../../components/confirmEmail/ConfirmEmail";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

interface FormErrors {
  email?: string | null;
  password?: string | null;
  confirmPassword?: string | null;
  [key: string]: string | null | undefined;
}

interface SubmitStatus {
  type: "success" | "error" | null;
  message: string;
}

export default function AuthSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const starGroupRef = useRef<SVGGElement>(null);
  const topLeftStarRef = useRef<SVGGElement>(null);

  const { login, signup, user, isAuthenticated } = useAuth();
  const router = useRouter();

  const [isLoginView, setIsLoginView] = useState(true);
  const [showConfirmEmail, setShowConfirmEmail] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !user || showConfirmEmail) return;
    router.replace("/chat");
  }, [isAuthenticated, router, showConfirmEmail, user]);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>({ type: null, message: "" });

  useEffect(() => {
    if (user && !formData.email) {
      setFormData((prev) => ({
        ...prev,
        email: user.email || "",
      }));
    }
  }, [user, formData.email]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};
    if (!isValidEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!isPasswordStrongEnough(formData.password)) {
      newErrors.password = "Password must be at least 8 characters long.";
    }
    if (!isLoginView && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      if (isLoginView) {
        const { user: loginUser, session: loginSession } = await login(
          formData.email,
          formData.password,
        );
        setSubmitStatus({
          type: "success",
          message: "Login successful! Redirecting...",
        });
        const loginConfirmed = !!(
          loginUser?.email_confirmed_at || loginUser?.confirmed_at
        );
        if (!loginConfirmed || !loginSession) {
          setShowConfirmEmail(true);
          return;
        }
        router.replace("/chat");
      } else {
        const { user: signupUser, session: signupSession } = await signup(
          formData.email,
          formData.password,
        );
        setSubmitStatus({
          type: "success",
          message: "Sign up successful! Check your email to confirm.",
        });
        const signupConfirmed = !!(
          signupUser?.email_confirmed_at || signupUser?.confirmed_at
        );
        if (!signupConfirmed || !signupSession) {
          setShowConfirmEmail(true);
          return;
        }
        router.replace("/chat");
      }

      setFormData({ email: "", password: "", confirmPassword: "" });
    } catch (error: any) {
      setSubmitStatus({
        type: "error",
        message: error.message || "An unexpected error occurred.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (prefersReduced) return;

      const star = starGroupRef.current;
      const section = sectionRef.current;
      if (!star || !section) return;

      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) {
          t.kill();
        }
      });
    },
    { scope: sectionRef },
  );

  if (showConfirmEmail) {
    return <ConfirmEmail />;
  }

  return (
    <section
      ref={sectionRef}
      id="auth"
      className="h-screen flex items-center justify-center bg-orange-50 relative"
    >
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold text-orange-600">
            Begin Your Journey
          </span>
          <h2 className="mt-2 text-4xl font-extrabold">
            {isLoginView ? "Welcome Back" : "Create Your Account"}
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            {isLoginView
              ? "Sign in to join our waitlist and continue your learning adventure with Edvay."
              : "Join Edvay to start your personalized learning journey."}
          </p>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-4xl flex items-center justify-center">
            <div
              className="hidden md:block pointer-events-none absolute right-[-6%] md:right-[-8%] top-1/2 transform -translate-y-1/2 z-10"
              style={{
                width: 420,
                height: 420,
                filter: "drop-shadow(0 24px 60px rgba(255,140,0,0.06))",
              }}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 256 256"
                className="w-full h-full"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <clipPath className=" " id="edvayClip">
                    <path d="M201.9018867924528,21.252830188679248L179.2,76.8L234.74716981132076,53.61509433962264L256,104.81509433962263L200.45283018867923,128L256,151.18490566037735L234.74716981132076,202.38490566037734L179.2,179.2L201.9018867924528,234.74716981132076L150.70188679245283,256L128,200.45283018867923L104.81509433962263,256L53.61509433962264,234.74716981132076L76.8,179.2L21.252830188679248,202.38490566037734L0,151.18490566037735L55.54716981132075,128L0,104.81509433962263L21.252830188679248,53.61509433962264L76.8,76.8L53.61509433962264,21.252830188679248L104.81509433962263,0L128,55.54716981132075L150.70188679245283,0L201.9018867924528,21.252830188679248Z" />
                  </clipPath>
                </defs>

                <g ref={starGroupRef} style={{ transformOrigin: "50% 50%" }}>
                  <rect
                    x="0"
                    y="0"
                    width="256"
                    height="256"
                    fill="#FB923C"
                    clipPath="url(#edvayClip)"
                  />
                  <path
                    d="M201.9018867924528,21.252830188679248L179.2,76.8L234.74716981132076,53.61509433962264L256,104.81509433962263L200.45283018867923,128L256,151.18490566037735L234.74716981132076,202.38490566037734L179.2,179.2L201.9018867924528,234.74716981132076L150.70188679245283,256L128,200.45283018867923L104.81509433962263,256L53.61509433962264,234.74716981132076L76.8,179.2L21.252830188679248,202.38490566037734L0,151.18490566037735L55.54716981132075,128L0,104.81509433962263L21.252830188679248,53.61509433962264L76.8,76.8L53.61509433962264,21.252830188679248L104.81509433962263,0L128,55.54716981132075L150.70188679245283,0L201.9018867924528,21.252830188679248Z"
                    fill="none"
                    stroke="rgba(255,140,0,0.12)"
                    strokeWidth="4"
                    clipPath="url(#edvayClip)"
                  />
                  <g
                    transform="translate(128,128)"
                    fill="#FB923C"
                    stroke="#FF8C00"
                    strokeOpacity="0.14"
                    strokeWidth="6"
                    strokeLinecap="round"
                  >
                    <line x1="0" y1="-36" x2="0" y2="-80" />
                    <line x1="36" y1="0" x2="80" y2="0" />
                    <line x1="0" y1="36" x2="0" y2="80" />
                    <line x1="-36" y1="0" x2="-80" y2="0" />
                  </g>
                </g>
              </svg>
            </div>

            <div
              className="relative z-20 w-full md:w-3/5 max-w-[760px]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.74), rgba(255,255,255,0.68))",
                backdropFilter: "blur(20px) saturate(140%)",
                WebkitBackdropFilter: "blur(20px) saturate(140%)",
                borderRadius: 28,
                border: "1px solid rgba(255,255,255,0.7)",
                boxShadow:
                  "0 24px 60px rgba(15,23,42,0.08), 0 12px 40px rgba(255,140,0,0.04)",
              }}
            >
              <div
                className="pointer-events-none absolute -top-10 right-0 sm:-left-24 sm:right-auto z-30"
                style={{ width: 120, height: 120 }}
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 256 256"
                  className="w-full h-full"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <defs>
                    <clipPath id="smallStarClip">
                      <path d="M201.9018867924528,21.252830188679248L179.2,76.8L234.74716981132076,53.61509433962264L256,104.81509433962263L200.45283018867923,128L256,151.18490566037735L234.74716981132076,202.38490566037734L179.2,179.2L201.9018867924528,234.74716981132076L150.70188679245283,256L128,200.45283018867923L104.81509433962263,256L53.61509433962264,234.74716981132076L76.8,179.2L21.252830188679248,202.38490566037734L0,151.18490566037735L55.54716981132075,128L0,104.81509433962263L21.252830188679248,53.61509433962264L76.8,76.8L53.61509433962264,21.252830188679248L104.81509433962263,0L128,55.54716981132075L150.70188679245283,0L201.9018867924528,21.252830188679248Z" />
                    </clipPath>
                  </defs>

                  <g
                    ref={topLeftStarRef}
                    style={{ transformOrigin: "50% 50%" }}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="256"
                      height="256"
                      fill="#FB923C"
                      clipPath="url(#smallStarClip)"
                    />
                    <path
                      d="M201.9018867924528,21.252830188679248L179.2,76.8L234.74716981132076,53.61509433962264L256,104.81509433962263L200.45283018867923,128L256,151.18490566037735L234.74716981132076,202.38490566037734L179.2,179.2L201.9018867924528,234.74716981132076L150.70188679245283,256L128,200.45283018867923L104.81509433962263,256L53.61509433962264,234.74716981132076L76.8,179.2L21.252830188679248,202.38490566037734L0,151.18490566037735L55.54716981132075,128L0,104.81509433962263L21.252830188679248,53.61509433962264L76.8,76.8L53.61509433962264,21.252830188679248L104.81509433962263,0L128,55.54716981132075L150.70188679245283,0L201.9018867924528,21.252830188679248Z"
                      fill="none"
                      stroke="rgba(255,140,0,0.12)"
                      strokeWidth="4"
                      clipPath="url(#smallStarClip)"
                    />
                    <g
                      transform="translate(128,128)"
                      fill="#FB923C"
                      stroke="#FF8C00"
                      strokeOpacity="0.14"
                      strokeWidth="6"
                      strokeLinecap="round"
                    >
                      <line x1="0" y1="-36" x2="0" y2="-80" />
                      <line x1="36" y1="0" x2="80" y2="0" />
                      <line x1="0" y1="36" x2="0" y2="80" />
                      <line x1="-36" y1="0" x2="-80" y2="0" />
                    </g>
                  </g>
                </svg>
              </div>
              <div className="p-8 md:p-12">
                <h3 className="text-3xl font-extrabold mb-2">
                  {isLoginView ? "Sign In" : "Sign Up"}
                </h3>
                <p className="text-sm text-slate-600 mb-6">
                  {isLoginView
                    ? "Enter your credentials to access your account."
                    : "Fill in your details to create an account."}
                </p>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-y-4">
                    <div>
                      <input
                        aria-label="Email"
                        name="email"
                        type="email"
                        placeholder="Email"
                        className={`input-field w-full ${
                          errors.email ? "border-red-500" : ""
                        }`}
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        aria-label="Password"
                        name="password"
                        type="password"
                        placeholder="Password"
                        className={`input-field w-full ${
                          errors.password ? "border-red-500" : ""
                        }`}
                        value={formData.password}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                      />
                      {errors.password && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.password}
                        </p>
                      )}
                    </div>
                    {!isLoginView && (
                      <div>
                        <input
                          aria-label="Confirm Password"
                          name="confirmPassword"
                          type="password"
                          placeholder="Confirm Password"
                          className={`input-field w-full ${
                            errors.confirmPassword ? "border-red-500" : ""
                          }`}
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          required
                          disabled={isSubmitting}
                        />
                        {errors.confirmPassword && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.confirmPassword}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {submitStatus.type === "success" && (
                    <div className="p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm">
                      {submitStatus.message}
                    </div>
                  )}
                  {submitStatus.type === "error" && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                      {submitStatus.message}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-3 rounded-lg text-white font-semibold shadow-sm transition-opacity disabled:opacity-70 disabled:cursor-not-allowed"
                      style={{
                        background: "linear-gradient(90deg,#FF8C00,#FF7A00)",
                      }}
                    >
                      {isSubmitting
                        ? isLoginView
                          ? "Signing In..."
                          : "Signing Up..."
                        : isLoginView
                          ? "Sign In"
                          : "Sign Up"}
                    </button>
                  </div>
                </form>

                <div className="mt-6 text-center">
                  <button
                    onClick={() => setIsLoginView(!isLoginView)}
                    className="text-xs text-slate-500 hover:text-orange-600"
                  >
                    {isLoginView
                      ? "Don't have an account? Sign Up"
                      : "Already have an account? Sign In"}
                  </button>
                </div>
              </div>

              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 28,
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0))",
                  mixBlendMode: "overlay",
                  pointerEvents: "none",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
