// src/components/features/BentoFeatures.jsx
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import globeImg from "../../assets/Illustrations/optimized/globe.webp";
import processImg from "../../assets/Illustrations/optimized/image-processing.webp";

gsap.registerPlugin(ScrollTrigger);

/**
 * Light-only bento features section.
 * - Uses Tailwind utilities + the .fancy-card CSS above.
 * - Grid layout maps to your grid-area mapping.
 * - All blocks use same outer block styling; inner content differs.
 */

{/* -----------------------
  Improved: Smart topic Understanding block
  - heavier heading
  - stacked vertical fields
  - clean colour accents: red / blue / green
  - accessible + sleek Tailwind-only styling
------------------------ */}
function ToneLikeField({ id, label, placeholder, color = "red" }) {
  const map = {
    red: {
      ring: "focus:ring-red-300",
      bg: "bg-red-100",
      border: "border-red-200",
      placeholder: "placeholder:text-red-500",
    },
    blue: {
      ring: "focus:ring-sky-200",
      bg: "bg-sky-50",
      border: "border-sky-100",
      placeholder: "placeholder:text-sky-400",
    },
    green: {
      ring: "focus:ring-emerald-200",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
      placeholder: "placeholder:text-emerald-400",
    },
  };
  const c = map[color] || map.red;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-semibold uppercase text-slate-500">
        {label}
      </label>

      <input
        id={id}
        name={id}
        aria-label={label}
        placeholder={placeholder}
        className={[
          "w-full rounded-xl px-4 py-3 text-sm font-semibold text-slate-800",
          "shadow-sm focus:outline-none transition-shadow duration-150",
          "placeholder:font-medium",
          // color variants
          c.bg,
          c.border,
          "border",
          c.placeholder,
          c.ring,
          "focus:border-transparent"
        ].join(" ")}
      />
    </div>
  );
}

export default function BentoFeatures() {
  const gridRef = useRef(null);

  useLayoutEffect(() => {
    const cards = gridRef.current?.querySelectorAll(".fancy-card");
    if (!cards) return;

    const triggers = [];

    cards.forEach((card, index) => {
      // Alternate left and right animations
      const isFromLeft = index % 2 === 0;
      const fromX = isFromLeft ? -500 : 500;

      // Initial state - coming from far side
      gsap.set(card, { 
        x: fromX, 
        opacity: 0,
      });

      // Smooth and gentle animation
      const tween = gsap.to(card, {
        x: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "top 40%",
          scrub: 1,
          once: true,
        },
      });

      // Store trigger for cleanup
      if (tween.scrollTrigger) {
        triggers.push(tween.scrollTrigger);
      }
    });

    return () => {
      // Kill only the triggers created in this component
      triggers.forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section id="features-section" aria-label="Features – Bento" className="py-24 bg-orange-50">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold text-orange-600 uppercase tracking-wide">Features</span>
          <h2 className="mt-2 text-4xl font-extrabold">Designed to 10x Learning for the Age of AI</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Explore powerful AI-driven features that adapt to every student's unique learning journey.
          </p>
        </div>

        <div className="features-grid" ref={gridRef}>
          {/* Smart topic understanding - IMPROVED VERSION */}
          <div className="fancy-card fancy-card-hoverable grid-smart p-6">
            <div className="flex flex-col sm:flex-row h-full justify-between items-stretch gap-4">
              {/* LEFT SIDE: Text Content */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-extrabold text-slate-800 tracking-normal mb-3">Smart topic <br /> Understanding</h3>

                </div>
                <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed max-w-prose">
                  Students enter grade, subject and topic and then Edvay automatically tailors explanations to their learning level.
                </p>
              </div>

              {/* RIGHT SIDE: Compact Form Fields */}
              <div className="flex-1 min-w-0 mt-6 sm:mt-0">
                <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
                  <ToneLikeField id="grade" label="Grade" placeholder="e.g. Grade 7" color="red" />
                  <ToneLikeField id="subject" label="Subject" placeholder="e.g. Science" color="blue" />
                  <ToneLikeField id="topic" label="Topic" placeholder="e.g. Photosynthesis" color="green" />
                </form>
              </div>
            </div>
          </div>

          {/* Visual learning support (tall block on right) */}
          <div className="fancy-card fancy-card-hoverable grid-visual p-6 bg-dot-black">
            <div className="flex flex-col h-full justify-between">
              <div>
                <h3 className="text-3xl font-extrabold text-slate-800 tracking-normal mb-3">Visual learning support</h3>
                <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">Each answer includes a relevant AI-generated image or visual illustration to make concepts easier to remember. Diagrams, small SVGs, and quick drawing hints that students can follow.</p>
              </div>
              <div className=" rounded-lg overflow-hidden ">
                {/* decorative placeholder image – replace with actual illustration */}
                  <img className="feature-img w-full h-full object-cover" src={processImg} alt="visual illustration" />

              </div>
            </div>
          </div>

          {/* Study in any language (globe image) */}
          <div className="fancy-card fancy-card-hoverable grid-language p-6">
            <div className="flex flex-col h-full justify-between">
              <div>
                <h3 className="text-3xl font-extrabold text-slate-800 tracking-normal mb-3">Study in any language</h3>
                <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">Create and study materials in 100+ languages.</p>
              </div>
              <div className="mt-4 h-36 rounded-lg overflow-hidden">
                <img className="feature-img w-full h-full object-cover" src={globeImg} alt="Globe illustration" />
              </div>
            </div>
          </div>

          {/* Smart small block (Study interactive) */}
          <div className="fancy-card fancy-card-hoverable grid-interactive p-6">
            <div className="flex flex-col h-full justify-between">
              <div>
                <h3 className="text-3xl font-extrabold text-slate-800 tracking-normal mb-3">Interactive learning</h3>
                <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">The AI interacts like a friendly tutor guiding students step by step rather than giving plain textbook answers.</p>
              </div>
            
              {/* Interactive quiz visualization */}
              <div className="mt-6 space-y-2">
                {/* Question */}
                <div className="rounded-lg bg-gradient-to-r from-slate-100 to-slate-50 border border-slate-200 p-2.5">
                  <p className="text-xs font-bold text-slate-700">Q: Which is the capital of France?</p>
                </div>

                {/* Options with hover interaction */}
                <div className="space-y-1.5">
                  <div className="group cursor-pointer">
                    <div className="rounded-lg bg-white border border-slate-200 p-2 group-hover:border-blue-400 group-hover:bg-blue-50 transition-all duration-300">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded border-2 border-slate-300 group-hover:border-blue-500 group-hover:bg-blue-500 transition-all duration-300"></div>
                        <p className="text-xs text-slate-700 font-medium">A. London</p>
                      </div>
                    </div>
                  </div>

                  <div className="group cursor-pointer">
                    <div className="rounded-lg bg-white border border-slate-200 p-2 group-hover:border-green-400 group-hover:bg-green-50 transition-all duration-300">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded border-2 border-slate-300 group-hover:border-green-500 group-hover:bg-green-500 transition-all duration-300"></div>
                        <p className="text-xs text-slate-700 font-medium">B. Paris</p>
                      </div>
                    </div>
                  </div>

                  <div className="group cursor-pointer">
                    <div className="rounded-lg bg-white border border-slate-200 p-2 group-hover:border-red-400 group-hover:bg-red-50 transition-all duration-300">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded border-2 border-slate-300 group-hover:border-red-500 group-hover:bg-red-500 transition-all duration-300"></div>
                        <p className="text-xs text-slate-700 font-medium">C. Berlin</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Voice input and output */}
          <div className="fancy-card fancy-card-hoverable grid-voice p-6">
            <div className="flex flex-col h-full justify-between">
              <div>
                <h3 className="text-3xl font-extrabold text-slate-800 tracking-normal mb-3">Voice input & output</h3>
                <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">Speak questions or listen to explanations — hands-free learning anytime.</p>
              </div>

              {/* Voice interface visualization - Horizontal */}
              <div className="mt-6 flex items-center justify-between gap-6">
                {/* Input Voice section */}
                <div className="flex flex-col items-center gap-2 flex-1 group">
                  <div className="flex-shrink-0 p-3 rounded-full bg-gradient-to-br from-red-100 to-pink-100 transition-all duration-300 group-hover:shadow-lg group-hover:scale-110">
                    <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 1a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                      <path d="M19 11v1a7 7 0 0 1-14 0v-1" opacity="0.6"></path>
                    </svg>
                  </div>
                  <div className="flex gap-1 h-10 items-end justify-center">
                    <div className="w-1 bg-gradient-to-t from-red-400 to-red-200 rounded-full transition-all duration-300" style={{height: '24px', animation: 'wave 0.6s ease-in-out infinite', animationDelay: '0s'}}></div>
                    <div className="w-1 bg-gradient-to-t from-red-400 to-red-200 rounded-full transition-all duration-300" style={{height: '16px', animation: 'wave 0.6s ease-in-out infinite', animationDelay: '0.1s'}}></div>
                    <div className="w-1 bg-gradient-to-t from-red-400 to-red-200 rounded-full transition-all duration-300" style={{height: '28px', animation: 'wave 0.6s ease-in-out infinite', animationDelay: '0.2s'}}></div>
                    <div className="w-1 bg-gradient-to-t from-red-400 to-red-200 rounded-full transition-all duration-300" style={{height: '20px', animation: 'wave 0.6s ease-in-out infinite', animationDelay: '0.3s'}}></div>
                    <div className="w-1 bg-gradient-to-t from-red-400 to-red-200 rounded-full transition-all duration-300" style={{height: '24px', animation: 'wave 0.6s ease-in-out infinite', animationDelay: '0.4s'}}></div>
                  </div>
                  <p className="text-xs font-semibold text-slate-700 mt-1">Input Voice</p>
                </div>

                {/* Center arrow - bidirectional */}
                <div className="flex-shrink-0 flex items-center justify-center px-2">
                  <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4" />
                    <line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                  </svg>
                </div>

                {/* Output Voice section */}
                <div className="flex flex-col items-center gap-2 flex-1 group">
                  <div className="flex-shrink-0 p-3 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 transition-all duration-300 group-hover:shadow-lg group-hover:scale-110">
                    <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M13.5 4.06c0-1.336-1.616-2.256-2.73-1.72l-5.24 3.102A1 1 0 005 6.13V17.87a1 1 0 00.53.882l5.24 3.102c1.112.536 2.73-.384 2.73-1.72V4.06zM15.5 12a3.5 3.5 0 015.905 2.75A3.5 3.5 0 0115.5 12z"></path>
                    </svg>
                  </div>
                  <div className="flex gap-1 h-10 items-end justify-center">
                    <div className="w-1 bg-gradient-to-t from-green-400 to-green-200 rounded-full transition-all duration-300" style={{height: '20px', animation: 'wave 0.6s ease-in-out infinite', animationDelay: '0s'}}></div>
                    <div className="w-1 bg-gradient-to-t from-green-400 to-green-200 rounded-full transition-all duration-300" style={{height: '28px', animation: 'wave 0.6s ease-in-out infinite', animationDelay: '0.1s'}}></div>
                    <div className="w-1 bg-gradient-to-t from-green-400 to-green-200 rounded-full transition-all duration-300" style={{height: '16px', animation: 'wave 0.6s ease-in-out infinite', animationDelay: '0.2s'}}></div>
                    <div className="w-1 bg-gradient-to-t from-green-400 to-green-200 rounded-full transition-all duration-300" style={{height: '24px', animation: 'wave 0.6s ease-in-out infinite', animationDelay: '0.3s'}}></div>
                    <div className="w-1 bg-gradient-to-t from-green-400 to-green-200 rounded-full transition-all duration-300" style={{height: '20px', animation: 'wave 0.6s ease-in-out infinite', animationDelay: '0.4s'}}></div>
                  </div>
                  <p className="text-xs font-semibold text-slate-700 mt-1">Output Voice</p>
                </div>
              </div>
            </div>
          </div>

          {/* One-Click Learning Prompts */}
          <div className="fancy-card fancy-card-hoverable grid-multisub  p-6">
            <div className="flex flex-col h-full justify-between">
              <div>
                <h3 className="text-3xl font-extrabold text-slate-800 tracking-normal mb-3">One-Click Learning Prompts</h3>
                <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">AI-powered feedback and guidance in real-time conversation.</p>
              </div>

              {/* Chat-like conversation display with dotted background */}
              <div 
                className="mt-6 flex-1 flex flex-col space-y-3 rounded-lg p-4 overflow-hidden bg-dot-black"
                style={{
                  backgroundImage: 'radial-gradient(circle, rgba(0, 0, 0, 0.1) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              >
                {/* AI tutor initial message */}
                <div className="flex items-start justify-start gap-2 animate-fade-in group" style={{animationDelay: '0.05s'}}>
                  <div className="size-6 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 transition-all duration-300 group-hover:-translate-y-1"></div>
                  <div className="max-w-xs rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-300 group-hover:-translate-x-2 group-hover:shadow-md">
                    <p className="text-xs text-slate-600"><strong>Hi!</strong> Let's explore photosynthesis today. What would you like to learn first?</p>
                  </div>
                </div>

                {/* Student question */}
                <div className="flex items-end justify-end gap-2 animate-fade-in group" style={{animationDelay: '0.15s'}}>
                  <div className="max-w-xs rounded-2xl border border-orange-200 bg-orange-50 p-3 shadow-sm transition-all duration-300 group-hover:translate-x-2 group-hover:shadow-md">
                    <p className="text-xs text-slate-700 font-medium">Can you explain the light reactions?</p>
                  </div>
                  <div className="size-6 shrink-0 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 transition-all duration-300 group-hover:-translate-y-1"></div>
                </div>

                {/* AI tutor explanation */}
                <div className="flex items-start justify-start gap-2 animate-fade-in group" style={{animationDelay: '0.25s'}}>
                  <div className="size-6 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 transition-all duration-300 group-hover:-translate-y-1"></div>
                  <div className="max-w-xs rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-300 group-hover:-translate-x-2 group-hover:shadow-md">
                    <p className="text-xs text-slate-600">Light reactions capture energy from sunlight and convert it into ATP and NADPH. This happens in the thylakoid membranes! 💡</p>
                  </div>
                </div>

                {/* Student message */}
                <div className="flex items-end justify-end gap-2 animate-fade-in group" style={{animationDelay: '0.35s'}}>
                  <div className="max-w-xs rounded-2xl border border-orange-200 bg-orange-50 p-3 shadow-sm transition-all duration-300 group-hover:translate-x-2 group-hover:shadow-md">
                    <p className="text-xs text-slate-700 font-medium">Thanks for explaining! Now I understand photosynthesis better.</p>
                  </div>
                  <div className="size-6 shrink-0 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 transition-all duration-300 group-hover:-translate-y-1"></div>
                </div>

                {/* AI tutor message */}
                <div className="flex items-start justify-start gap-2 animate-fade-in group" style={{animationDelay: '0.45s'}}>
                  <div className="size-6 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 transition-all duration-300 group-hover:-translate-y-1"></div>
                  <div className="max-w-xs rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-300 group-hover:-translate-x-2 group-hover:shadow-md">
                    <p className="text-xs text-slate-600"><strong>Great!</strong> You've mastered the light reactions. Next, let's dive into the Calvin cycle with a quick quiz. 🚀</p>
                  </div>
                </div>

                {/* Follow-up student message */}
                <div className="flex items-end justify-end gap-2 animate-fade-in group" style={{animationDelay: '0.55s'}}>
                  <div className="max-w-xs rounded-2xl border border-orange-200 bg-orange-50 p-3 shadow-sm transition-all duration-300 group-hover:translate-x-2 group-hover:shadow-md">
                    <p className="text-xs text-slate-700 font-medium">Sure! I'm ready for the quiz.</p>
                  </div>
                  <div className="size-6 shrink-0 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 transition-all duration-300 group-hover:-translate-y-1"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Personalized for Every Grade */}
          <div className="fancy-card fancy-card-hoverable grid-personalized p-6">
            <div className="flex flex-col h-full justify-between">
              <div>
                <h3 className="text-3xl font-extrabold text-slate-800 tracking-normal mb-3">Personalized for Every Grade</h3>
                <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">Content tailored by grade level and learning pace.</p>
              </div>
              
              {/* Dropdown-style grade selector with fade effect */}
              <div className="mt-4 relative">
                {/* Grade label */}
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Grade</div>
                
                {/* Grades container with fade effect */}
                <div className="space-y-1.5 relative overflow-hidden" style={{
                  maskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)',
                }}>
                  <div className="space-y-1.5">
                    <div className="grades-item rounded-lg bg-gradient-to-r from-purple-100 to-purple-50 border border-purple-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                      <div className="px-3.5 py-2 flex items-center justify-between cursor-pointer hover:bg-purple-200/30 transition-colors duration-200">
                        <span className="font-semibold text-purple-800 text-sm">Grade 6</span>
                        <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      </div>
                    </div>

                    <div className="grades-item rounded-lg bg-gradient-to-r from-blue-100 to-blue-50 border border-blue-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                      <div className="px-3.5 py-2 flex items-center justify-between cursor-pointer hover:bg-blue-200/30 transition-colors duration-200">
                        <span className="font-semibold text-blue-800 text-sm">Grade 7</span>
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      </div>
                    </div>

                    <div className="grades-item rounded-lg bg-gradient-to-r from-red-100 to-red-50 border border-red-200 overflow-hidden shadow-sm opacity-35">
                      <div className="px-3.5 py-2 flex items-center justify-between">
                        <span className="font-semibold text-red-800 text-sm">Grade 8</span>
                        <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Multi Subject Coverage */}
          <div className="fancy-card fancy-card-hoverable grid-prompts p-6">
              <div className="flex flex-col h-full justify-between">
              <div>
                <h3 className="text-3xl font-extrabold text-slate-800 tracking-normal mb-3">Multi-Subject Coverage</h3>
                <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">Math, Science, English, History — aligned to mid-school syllabus.</p>
              </div>

              {/* Subject pills with icons and colors */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 p-2.5 hover:shadow-md transition-all duration-300 group cursor-pointer">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center text-white text-xs font-bold">∑</div>
                  <span className="text-xs font-semibold text-blue-800">Math</span>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-50 to-green-100 border border-green-200 p-2.5 hover:shadow-md transition-all duration-300 group cursor-pointer">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center text-white text-xs font-bold">⚗</div>
                  <span className="text-xs font-semibold text-green-800">Science</span>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 p-2.5 hover:shadow-md transition-all duration-300 group cursor-pointer">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">📖</div>
                  <span className="text-xs font-semibold text-purple-800">English</span>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 p-2.5 hover:shadow-md transition-all duration-300 group cursor-pointer">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center text-white text-xs font-bold">🏛</div>
                  <span className="text-xs font-semibold text-amber-800">History</span>
                </div>
              </div>
            </div>
          </div>

          {/* Adding / CTA block */}
          <div className="fancy-card fancy-card-hoverable grid-adding p-6">
            <div className="flex flex-col h-full items-center justify-center gap-6">
              {/* Circular plus icon with rotation on hover */}
              <div className="relative group cursor-pointer">
                <div className="w-16 h-16 rounded-full border-[4px] border-slate-800 flex items-center justify-center transition-all duration-[800ms] ease-in-out group-hover:rotate-[360deg] group-hover:border-slate-900 group-hover:shadow-lg group-hover:shadow-slate-300">
                  <svg className="w-8 h-8 text-slate-800 transition-all duration-[800ms] ease-in-out group-hover:rotate-[180deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-extrabold text-slate-800 mb-2">More features coming soon!</h3>
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
