// src/components/features/FeaturesSection.jsx
import React, { useEffect } from "react";
import clsx from "clsx";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

/* small data for demo */
const FEATURES = [
  {
    id: "lang",
    title: "Study in Any Language",
    body: "Create and study materials in 100+ languages — ideal for translations and multilingual learning.",
    type: "media",
    imgLight: "/assets/illustrations/globe.png",
    imgDark: "/assets/illustrations/globe-dark.png",
  },
  {
    id: "notes",
    title: "Smart Note Generation",
    body: "Summarize lectures into Cornell, Compact, Table or Summary notes automatically.",
    type: "text",
  },
  {
    id: "export",
    title: "Export to Anki & Quizlet",
    body: "Export flashcards to Anki, Quizlet or print as a PDF for offline review.",
    type: "icons",
  },
  {
    id: "formats",
    title: "Multiple Learning Formats",
    body: "Q&As, cloze, MCQs and flashcards — generated to match the way you learn best.",
    type: "wide",
  },
  {
    id: "tutor",
    title: "Personalized 24/7 Tutor",
    body: "Get tailored feedback about your strengths, weak points, and next steps.",
    type: "text",
  },
];

function useEntranceAnimation(selector = ".feature-card") {
  useEffect(() => {
    const nodes = document.querySelectorAll(selector);
    gsap.fromTo(
      nodes,
      { y: 18, opacity: 0, scale: 0.995 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: nodes[0] ? nodes[0].closest("section") : null,
          start: "top 80%",
        },
      }
    );
  }, [selector]);
}

function FeatureCard({ item, className }) {
  const isMedia = item.type === "media";
  const isWide = item.type === "wide";
  return (
    <article
      tabIndex={0}
      className={clsx(
        "feature-card group relative overflow-hidden rounded-2xl border border-transparent bg-white/60 backdrop-blur-md transition-shadow duration-300",
        "focus:outline-none focus:ring-4 focus:ring-orange-100",
        className
      )}
      aria-labelledby={`feature-${item.id}-title`}
    >
      {/* Decorative layered paper effect */}
      <div className="layer before:absolute before:inset-0 before:-z-10 before:rounded-2xl before:transform-gpu before:translate-y-3 before:rotate-3 before:bg-white/80 before:border before:border-white/60 before:shadow-[inset_0_0_6px_rgba(0,0,0,0.06)] group-hover:before:rotate-0 group-hover:before:translate-y-0 transition-all"></div>

      <div className="p-5 flex flex-col h-full justify-between">
        <div>
          <h3 id={`feature-${item.id}-title`} className="text-xl font-bold text-slate-800 mb-2">
            {item.title}
          </h3>
          <p className="text-sm text-slate-600">{item.body}</p>
        </div>

        {/* bottom area: media or icons or sample cards */}
        {isMedia ? (
          <div className="mt-4 w-full h-56 md:h-40 overflow-hidden rounded-lg">
            <picture>
              <source srcSet={item.imgDark} media="(prefers-color-scheme: dark)" />
              <img
                src={item.imgLight}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transform transition-transform duration-400 group-hover:scale-105"
              />
            </picture>
          </div>
        ) : item.type === "icons" ? (
          <div className="mt-4 flex gap-3 items-center">
            {/* tiny icon badges */}
            <div className="h-12 w-12 rounded-full bg-white p-2 border flex items-center justify-center shadow-sm">🔁</div>
            <div className="h-12 w-12 rounded-full bg-white p-2 border flex items-center justify-center shadow-sm">📄</div>
            <div className="h-12 w-12 rounded-full bg-white p-2 border flex items-center justify-center shadow-sm">🧠</div>
          </div>
        ) : isWide ? (
          <div className="mt-4 px-2 py-6 bg-white/30 rounded-lg border border-white/40 flex gap-3 justify-center">
            <div className="w-28 h-28 rounded-2xl bg-white/70 border flex items-center justify-center text-xs text-slate-700">Flashcard</div>
            <div className="w-28 h-28 rounded-2xl bg-white/70 border flex items-center justify-center text-xs text-slate-700">Cloze</div>
            <div className="w-28 h-28 rounded-2xl bg-white/70 border flex items-center justify-center text-xs text-slate-700">MCQ</div>
          </div>
        ) : (
          <div />
        )}
      </div>
    </article>
  );
}

export default function FeaturesSection() {
  useEntranceAnimation(); // simple entrance via GSAP
  return (
    <section className="pt-24" aria-label="Features">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-6 py-4 lg:py-8">
          <span className="font-semibold text-orange-600">Futureproof</span>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Designed to 10x Learning for the Age of AI</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:auto-rows-[22rem] md:grid-cols-3">
          {/* first row: three cards */}
          <FeatureCard item={FEATURES[0]} className="md:row-span-1" />
          <FeatureCard item={FEATURES[1]} className="md:row-span-1" />
          <FeatureCard item={FEATURES[2]} className="md:row-span-1" />

          {/* wide card spanning two columns */}
          <FeatureCard item={FEATURES[3]} className="md:col-span-2 md:row-span-1" />

          {/* last card */}
          <FeatureCard item={FEATURES[4]} className="md:row-span-1" />
        </div>
      </div>
    </section>
  );
}
