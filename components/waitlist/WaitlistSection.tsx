"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { isValidEmail } from "../../lib/validation";
import { SUPABASE_CONFIG } from "../../lib/supabase";

gsap.registerPlugin(ScrollTrigger);

interface WaitlistForm {
  name: string;
  email: string;
  referralCode: string;
}

interface WaitlistSubmitStatus {
  type: "success" | "error";
  message: string;
}

export default function WaitlistSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const starGroupRef = useRef<HTMLDivElement>(null);
  const scrollVelocityRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);
  const rotationRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);

  const [formData, setFormData] = useState<WaitlistForm>({
    name: "",
    email: "",
    referralCode: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<WaitlistSubmitStatus | null>(null);
  const [userReferralCode, setUserReferralCode] = useState("");
  const [position, setPosition] = useState<number | null>(null);
  const [alreadyOnWaitlist, setAlreadyOnWaitlist] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get("ref");
      if (ref) {
        setFormData((prev) => ({ ...prev, referralCode: ref }));
      }
    }
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!formData.name.trim()) {
        setSubmitStatus({ type: "error", message: "Please enter your name" });
        setTimeout(() => setSubmitStatus(null), 3000);
        return;
      }

      if (!isValidEmail(formData.email)) {
        setSubmitStatus({
          type: "error",
          message: "Please enter a valid email",
        });
        setTimeout(() => setSubmitStatus(null), 3000);
        return;
      }

      setIsSubmitting(true);
      setSubmitStatus(null);

      try {
        const response = await fetch(
          `${SUPABASE_CONFIG.URL}/functions/v1/join-waitlist`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              apikey: SUPABASE_CONFIG.PUBLISHABLE_KEY,
            },
            body: JSON.stringify({
              name: formData.name.trim(),
              email: formData.email.trim().toLowerCase(),
              referredBy: formData.referralCode.trim() || null,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to join waitlist");
        }

        if (data.alreadyOnList) {
          setAlreadyOnWaitlist(true);
          setUserReferralCode(data.referralCode);
          setPosition(data.position);
          setSubmitStatus({
            type: "success",
            message: data.message || "You're already on the waitlist!",
          });
        } else {
          setSubmitStatus({
            type: "success",
            message: data.message || "Successfully joined the waitlist!",
          });
          setUserReferralCode(data.referralCode);
          setPosition(data.position);
          setAlreadyOnWaitlist(true);
          setFormData({ name: "", email: "", referralCode: "" });
        }
      } catch (error: any) {
        console.error("Waitlist Error:", error);
        setSubmitStatus({
          type: "error",
          message:
            error.message || "Failed to join waitlist. Please try again.",
        });
        setTimeout(() => setSubmitStatus(null), 5000);
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData]
  );

  const copyReferralLink = useCallback(() => {
    const link = `${window.location.origin}/waitlist?ref=${userReferralCode}`;
    navigator.clipboard
      .writeText(link)
      .then(() => {
        setSubmitStatus({ type: "success", message: "Referral link copied to clipboard!" });
        setTimeout(() => setSubmitStatus(null), 3000);
      })
      .catch(() => {
        setSubmitStatus({ type: "error", message: "Failed to copy link" });
        setTimeout(() => setSubmitStatus(null), 3000);
      });
  }, [userReferralCode]);

  useGSAP(
    () => {
      const prefersReduced =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const star = starGroupRef.current;
      const section = sectionRef.current;
      if (!star || !section) return;

      const animateRotation = () => {
        rotationRef.current += scrollVelocityRef.current;
        gsap.set(star, { rotation: rotationRef.current });
        scrollVelocityRef.current *= 0.92;

        if (Math.abs(scrollVelocityRef.current) > 0.05) {
          animationFrameRef.current = requestAnimationFrame(animateRotation);
        }
      };

      const handleScroll = () => {
        const currentScrollY = window.scrollY;
        const velocity = (currentScrollY - lastScrollYRef.current) * 0.5;
        scrollVelocityRef.current = velocity;
        lastScrollYRef.current = currentScrollY;

        if (!animationFrameRef.current) {
          animationFrameRef.current = requestAnimationFrame(animateRotation);
        }
      };

      window.addEventListener("scroll", handleScroll, { passive: true });

      gsap.fromTo(
        star,
        { scale: 0, rotation: -180, opacity: 0 },
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 1.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      return () => {
        window.removeEventListener("scroll", handleScroll);
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-24 bg-gradient-to-br from-red-50 via-orange-50 to-pink-50 text-slate-900 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 left-8 w-72 h-72 bg-orange-300/25 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-16 right-8 w-96 h-96 bg-rose-300/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div
        ref={starGroupRef}
        className="absolute top-16 right-8 md:right-16 w-16 h-16 opacity-60"
      >
        <svg
          viewBox="0 0 51 48"
          fill="currentColor"
          className="text-orange-400"
        >
          <path d="m25.5 0 7.5 16.5L50 18l-13 11.5L40.5 48 25.5 39 10.5 48 14 29.5 1 18l17-1.5L25.5 0Z" />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-orange-600 uppercase tracking-wide">
              Early Access
            </span>
            <h1 className="mt-2 text-4xl md:text-5xl font-extrabold text-slate-900">
              {alreadyOnWaitlist ? "You're on the List!" : "Join the Waitlist"}
            </h1>
            <p className="mt-4 text-lg md:text-xl text-slate-600">
              {alreadyOnWaitlist
                ? "Thank you for joining! Share your referral link to move up the list."
                : "Be among the first to experience the future of AI-powered education. Get early access and exclusive benefits!"}
            </p>
          </div>

          {alreadyOnWaitlist && userReferralCode && (
            <div className="bg-white/70 border border-emerald-200 rounded-2xl p-8 mb-8 backdrop-blur-xl shadow-xl">
              <h3 className="text-2xl font-bold text-emerald-700 mb-4">
                You are on the list!
              </h3>
              {position && (
                <p className="text-slate-600 mb-4">
                  You&apos;re{" "}
                  <span className="font-bold text-slate-900">#{position}</span> on
                  the waitlist
                </p>
              )}
              <p className="text-slate-600 mb-6">
                Share your referral link to move up the list. For every person
                who joins using your link, you both move up!
              </p>
              <div className="bg-orange-50 rounded-lg p-4 mb-4 border border-orange-100">
                <p className="text-sm text-slate-500 mb-2">
                  Your referral code:
                </p>
                <p className="text-xl font-mono text-orange-700 break-all">
                  {userReferralCode}
                </p>
              </div>
              <button
                onClick={copyReferralLink}
                className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
              >
                Copy Referral Link
              </button>
            </div>
          )}

          {!alreadyOnWaitlist && (
            <form
              onSubmit={handleSubmit}
              className="bg-white/75 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/90"
            >
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-600 mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition-all"
                  disabled={isSubmitting}
                  required
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-600 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition-all"
                  disabled={isSubmitting}
                  required
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="referralCode"
                  className="block text-sm font-medium text-slate-600 mb-2"
                >
                  Referral Code{" "}
                  <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  type="text"
                  id="referralCode"
                  name="referralCode"
                  value={formData.referralCode}
                  onChange={handleChange}
                  placeholder="Enter referral code if you have one"
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition-all"
                  disabled={isSubmitting}
                />
              </div>

              {submitStatus && (
                <div
                  className={`mb-6 p-4 rounded-lg ${
                    submitStatus.type === "success"
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                      : "bg-rose-50 border border-rose-200 text-rose-700"
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100"
              >
                {isSubmitting ? "Joining..." : "Join Waitlist"}
              </button>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <h3 className="text-lg font-semibold mb-4 text-center">
                  What you&apos;ll get:
                </h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-3">✓</span>
                    <span>Early access to new features</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-3">✓</span>
                    <span>Exclusive discounts and offers</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-3">✓</span>
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-3">✓</span>
                    <span>Influence product development</span>
                  </li>
                </ul>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
