// src/components/contact/ContactSection.jsx
import React, { useRef, useLayoutEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../../config/emailjs';
import { useThrottle } from '../../hooks/useThrottle';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef(null);
  const starGroupRef = useRef(null);
  const topLeftStarRef = useRef(null);
  const scrollVelocityRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const rotationRef = useRef(0);
  const animationFrameRef = useRef(null);

  // Form state
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  // Handle input changes
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  // Handle form submission
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.from_name || !formData.from_email || !formData.message) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 3000);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Prepare template params and include reply_to explicitly so the email's Reply-To is the visitor
      const templateParams = {
        ...formData,
        reply_to: formData.from_email,
<<<<<<< HEAD
        to_email: process.env.REACT_APP_RECIPIENT_EMAIL || 'edvay.limited@gmail.com',
=======
        // Ensure the recipient is set (useful if your EmailJS template uses a variable for the "To" field)
        to_email: recipientEmail
>>>>>>> f0accd9018cb6a3963803fba40afc73c0a486a64
      };

      // Send email using EmailJS
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      // Success!
      setSubmitStatus('success');
      setFormData({ from_name: '', from_email: '', message: '' }); // Clear form
      
      // Hide success message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
      
      // Hide error message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData]);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const star = starGroupRef.current;
    const topLeftStar = topLeftStarRef.current;
    const section = sectionRef.current;
    if (!star || !section) return;

    // Kill only existing contact section triggers (if any from previous renders)
    ScrollTrigger.getAll().forEach((t) => {
      if (t.trigger === section) {
        t.kill();
      }
    });

    // Momentum-based rotation animation
    const animateRotation = () => {
      // Apply current rotation
      rotationRef.current += scrollVelocityRef.current;
      gsap.set(star, { rotation: rotationRef.current });
      if (topLeftStar) {
        gsap.set(topLeftStar, { rotation: rotationRef.current });
      }

      // Gradually slow down (friction effect)
      scrollVelocityRef.current *= 0.92; // Friction coefficient (0.92 = gentle slowdown)

      // Continue animation if still moving
      if (Math.abs(scrollVelocityRef.current) > 0.05) {
        animationFrameRef.current = requestAnimationFrame(animateRotation);
      }
    };

    // Track scroll velocity with throttling for better performance
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollYRef.current;
      
      // Convert scroll delta to rotation velocity (adjust multiplier for speed)
      scrollVelocityRef.current = scrollDelta * 0.5; // 0.5 = moderate rotation speed
      
      lastScrollYRef.current = currentScrollY;

      // Cancel existing animation frame and start new one
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      animationFrameRef.current = requestAnimationFrame(animateRotation);
    };

    const throttledScroll = useThrottle(handleScroll, 16); // ~60fps

    // ScrollTrigger for entrance animation
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      end: "bottom top",
      onEnter() {
        gsap.to(star, { rotation: "+=160", duration: 0.6, ease: "power2.out" });
        if (topLeftStar) {
          gsap.to(topLeftStar, { rotation: "+=160", duration: 0.6, ease: "power2.out" });
        }
      },
      onLeaveBack() {
        rotationRef.current = 0;
        gsap.to(star, { rotation: 0, duration: 0.8, ease: "power2.out" });
        if (topLeftStar) {
          gsap.to(topLeftStar, { rotation: 0, duration: 0.8, ease: "power2.out" });
        }
      },
    });

    // Add scroll listener with throttling
    window.addEventListener("scroll", throttledScroll, { passive: true });
    lastScrollYRef.current = window.scrollY;

    return () => {
      trigger.kill();
      window.removeEventListener("scroll", throttledScroll);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []); // Empty deps - all refs are stable

  return (
    <section ref={sectionRef} id="contact" className="py-24 bg-orange-50 relative">
      <style>{`
        .input-field {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1px solid rgba(15, 23, 42, 0.1);
          border-radius: 0.5rem;
          font-size: 1rem;
          transition: all 0.3s ease;
          background-color: rgba(255, 255, 255, 0.5);
          font-family: inherit;
        }
        .input-field:focus {
          outline: none;
          border-color: #FF8C00;
          background-color: rgba(255, 255, 255, 0.8);
          box-shadow: 0 0 0 3px rgba(255, 140, 0, 0.1);
        }
        .input-field:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        textarea.input-field {
          resize: vertical;
          min-height: 120px;
        }
      `}</style>
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold text-orange-600">Get In Touch</span>
          <h2 className="mt-2 text-4xl font-extrabold">Let's Start a Conversation</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Have questions or want to collaborate? We'd love to hear from you.
          </p>
        </div>

        {/* Contact Card with Stars */}
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-4xl flex items-center justify-center">
            {/* Large masked SVG (behind the card) */}
            <div
              className="pointer-events-none absolute right-[-6%] md:right-[-8%] top-1/2 transform -translate-y-1/2 z-10"
              style={{ width: 420, height: 420, filter: "drop-shadow(0 24px 60px rgba(255,140,0,0.06))" }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 256 256" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <clipPath id="edvayClip">
                    <path d="M201.9018867924528,21.252830188679248L179.2,76.8L234.74716981132076,53.61509433962264L256,104.81509433962263L200.45283018867923,128L256,151.18490566037735L234.74716981132076,202.38490566037734L179.2,179.2L201.9018867924528,234.74716981132076L150.70188679245283,256L128,200.45283018867923L104.81509433962263,256L53.61509433962264,234.74716981132076L76.8,179.2L21.252830188679248,202.38490566037734L0,151.18490566037735L55.54716981132075,128L0,104.81509433962263L21.252830188679248,53.61509433962264L76.8,76.8L53.61509433962264,21.252830188679248L104.81509433962263,0L128,55.54716981132075L150.70188679245283,0L201.9018867924528,21.252830188679248Z" />
                  </clipPath>
                </defs>

                <g ref={starGroupRef} style={{ transformOrigin: "50% 50%" }}>
                  {/* gradient background */}
                  <rect x="0" y="0" width="256" height="256" fill="#FB923C" clipPath="url(#edvayClip)" />
                  {/* subtle strokes for depth */}
                  <path
                    d="M201.9018867924528,21.252830188679248L179.2,76.8L234.74716981132076,53.61509433962264L256,104.81509433962263L200.45283018867923,128L256,151.18490566037735L234.74716981132076,202.38490566037734L179.2,179.2L201.9018867924528,234.74716981132076L150.70188679245283,256L128,200.45283018867923L104.81509433962263,256L53.61509433962264,234.74716981132076L76.8,179.2L21.252830188679248,202.38490566037734L0,151.18490566037735L55.54716981132075,128L0,104.81509433962263L21.252830188679248,53.61509433962264L76.8,76.8L53.61509433962264,21.252830188679248L104.81509433962263,0L128,55.54716981132075L150.70188679245283,0L201.9018867924528,21.252830188679248Z"
                    fill="none"
                    stroke="rgba(255,140,0,0.12)"
                    strokeWidth="4"
                    clipPath="url(#edvayClip)"
                  />
                  {/* light inner lines */}
                  <g transform="translate(128,128)" fill="#FB923C" stroke="#FF8C00" strokeOpacity="0.14" strokeWidth="6" strokeLinecap="round">
                    <line x1="0" y1="-36" x2="0" y2="-80" />
                    <line x1="36" y1="0" x2="80" y2="0" />
                    <line x1="0" y1="36" x2="0" y2="80" />
                    <line x1="-36" y1="0" x2="-80" y2="0" />
                  </g>
                </g>
              </svg>
            </div>

            {/* glassy contact card (front) */}
            <div
              className="relative z-20 w-full md:w-3/5 max-w-[760px]"
              style={{
                background: "linear-gradient(180deg, rgba(255,255,255,0.74), rgba(255,255,255,0.68))",
                backdropFilter: "blur(20px) saturate(140%)",
                WebkitBackdropFilter: "blur(20px) saturate(140%)",
                borderRadius: 28,
                border: "1px solid rgba(255,255,255,0.7)",
                boxShadow: "0 24px 60px rgba(15,23,42,0.08), 0 12px 40px rgba(255,140,0,0.04)"
              }}
            >
              {/* Small star beside "Get in touch" heading */}
              <div
                // Mobile: place the small star to the right of the contact card
                // Desktop (sm+): keep the original left placement
                className="pointer-events-none absolute -top-10 right-0 sm:-left-24 sm:right-auto z-30"
                style={{ width: 120, height: 120 }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 256 256" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <clipPath id="smallStarClip">
                      <path d="M201.9018867924528,21.252830188679248L179.2,76.8L234.74716981132076,53.61509433962264L256,104.81509433962263L200.45283018867923,128L256,151.18490566037735L234.74716981132076,202.38490566037734L179.2,179.2L201.9018867924528,234.74716981132076L150.70188679245283,256L128,200.45283018867923L104.81509433962263,256L53.61509433962264,234.74716981132076L76.8,179.2L21.252830188679248,202.38490566037734L0,151.18490566037735L55.54716981132075,128L0,104.81509433962263L21.252830188679248,53.61509433962264L76.8,76.8L53.61509433962264,21.252830188679248L104.81509433962263,0L128,55.54716981132075L150.70188679245283,0L201.9018867924528,21.252830188679248Z" />
                    </clipPath>
                  </defs>

                  <g ref={topLeftStarRef} style={{ transformOrigin: "50% 50%" }}>
                    <rect x="0" y="0" width="256" height="256" fill="#FB923C" clipPath="url(#smallStarClip)" />
                    <path
                      d="M201.9018867924528,21.252830188679248L179.2,76.8L234.74716981132076,53.61509433962264L256,104.81509433962263L200.45283018867923,128L256,151.18490566037735L234.74716981132076,202.38490566037734L179.2,179.2L201.9018867924528,234.74716981132076L150.70188679245283,256L128,200.45283018867923L104.81509433962263,256L53.61509433962264,234.74716981132076L76.8,179.2L21.252830188679248,202.38490566037734L0,151.18490566037735L55.54716981132075,128L0,104.81509433962263L21.252830188679248,53.61509433962264L76.8,76.8L53.61509433962264,21.252830188679248L104.81509433962263,0L128,55.54716981132075L150.70188679245283,0L201.9018867924528,21.252830188679248Z"
                      fill="none"
                      stroke="rgba(255,140,0,0.12)"
                      strokeWidth="4"
                      clipPath="url(#smallStarClip)"
                    />
                    <g transform="translate(128,128)" fill="#FB923C" stroke="#FF8C00" strokeOpacity="0.14" strokeWidth="6" strokeLinecap="round">
                      <line x1="0" y1="-36" x2="0" y2="-80" />
                      <line x1="36" y1="0" x2="80" y2="0" />
                      <line x1="0" y1="36" x2="0" y2="80" />
                      <line x1="-36" y1="0" x2="-80" y2="0" />
                    </g>
                  </g>
                </svg>
              </div>
              <div className="p-8 md:p-12">
                <h3 className="text-3xl font-extrabold mb-2" style={{ fontFamily: "Poppins, Inter, sans-serif" }}>
                  Get in touch
                </h3>
                <p className="text-sm text-slate-600 mb-6">
                  Questions, collabs, or feedback? Drop a message — we reply within 1–2 days.
                </p>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      aria-label="Name" 
                      name="from_name" 
                      placeholder="Name" 
                      className="input-field"
                      value={formData.from_name}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                    />
                    <input 
                      aria-label="Email" 
                      name="from_email" 
                      type="email"
                      placeholder="Email" 
                      className="input-field"
                      value={formData.from_email}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <textarea 
                    aria-label="Message" 
                    name="message" 
                    placeholder="Your message..." 
                    className="input-field"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                  />

                  {/* Status Messages */}
                  {submitStatus === 'success' && (
                    <div 
                      className="p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm"
                      role="alert"
                      aria-live="polite"
                    >
                      Message sent successfully! We'll get back to you soon.
                    </div>
                  )}
                  {submitStatus === 'error' && (
                    <div 
                      className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm"
                      role="alert"
                      aria-live="polite"
                    >
                      {!formData.from_name || !formData.from_email || !formData.message 
                        ? 'Please fill in all fields.' 
                        : 'Failed to send message. Please try again or email us directly.'}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-3 rounded-lg text-white font-semibold shadow-sm transition-opacity disabled:opacity-70 disabled:cursor-not-allowed"
                      style={{ background: "linear-gradient(90deg,#FF8C00,#FF7A00)" }}
                    >
                      {isSubmitting ? 'Sending...' : 'Send'}
                    </button>
                    <div className="text-xs text-slate-500">We respect your privacy.</div>
                  </div>
                </form>
              </div>

              {/* sheen overlay */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 28,
                  background: "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0))",
                  mixBlendMode: "overlay",
                  pointerEvents: "none"
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}