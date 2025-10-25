import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";



export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // refs for mobile accessibility
  const firstMobileLinkRef = useRef(null);

  // Manage focus + escape key + body scroll lock when mobile menu is open
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    if (open) {
      // lock scroll
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      // focus first link
      setTimeout(() => {
        firstMobileLinkRef.current?.focus();
      }, 50);
      window.addEventListener("keydown", onKey);

      return () => {
        document.body.style.overflow = previous;
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [open]);

  // Handle smooth scroll to section
  const handleSectionClick = (sectionId) => {
    setOpen(false);
    
    // If on home page, just scroll to section
    if (location.pathname === "/") {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Navigate to home and scroll to section
      navigate("/", { state: { scrollTo: sectionId } });
    }
  };

  // Handle scroll to section on page load if state is passed
  useEffect(() => {
    const state = location.state;
    if (state?.scrollTo) {
      const timer = setTimeout(() => {
        const element = document.getElementById(state.scrollTo);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location]);
  
  const navLeft = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
  ];
  const navRight = [
    { label: "Features", action: () => handleSectionClick("features-section") },
    { label: "Contact", action: () => handleSectionClick("contact") },
  ];

  return (
    <>
  <header className="fixed inset-x-2 sm:inset-x-4 top-6 z-50 flex justify-center pointer-events-none boxshadow-lg">
        <nav
          className={`pointer-events-auto w-full max-w-[calc(100%-1rem)] sm:max-w-3xl mx-auto box-border
            transition-all duration-300 ease-out
            ${scrolled ? "backdrop-blur-sm bg-white/70" : "backdrop-blur-md bg-white/65"}
            border border-white/60 rounded-3xl px-4 py-2`}
          role="navigation"
          aria-label="Main navigation"
          style={{
            boxShadow:
              scrolled
                ? "0 10px 30px rgba(15, 23, 42, 0.06), 0 1px 0 rgba(255,140,0,0.04)"
                : "0 6px 18px rgba(15,23,42,0.04), 0 3px 12px rgba(255,140,0,0.035)",
            // subtle orange glow to separate from white background
          }}
        >
          <div className="flex items-center justify-between gap-4">
            {/* left links */}
            <ul className="hidden sm:flex items-center gap-2">
              {navLeft.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className={`px-3 py-2 rounded-lg text-sm font-bold transition
                      ${location.pathname === item.to 
                        ? 'text-orange-600 bg-orange-50' 
                        : 'text-slate-800 hover:text-orange-600 hover:bg-orange-50'
                      }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* center logo */}
            <div className="flex-1 flex justify-start sm:justify-center items-center">
              <Link to="/" className="inline-flex items-center gap-3 no-underline hover:opacity-90 transition-opacity">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,175,64,0.10), rgba(255,140,0,0.06))",
                    boxShadow: "inset 0 -6px 16px rgba(255,140,0,0.03)",
                  }}
                >
                  {/* bold text badge — replace with SVG if you have one */}
                  <span className="text-orange-600 font-extrabold text-sm tracking-tight select-none" style={{ fontFamily: "'Poppins', 'Inter', sans-serif" }}>
                    EDU
                  </span>
                </div>
                <span className="text-slate-800 font-semibold text-base pl-2 sm:pl-0" style={{ fontFamily: "'Poppins', 'Inter', sans-serif" }}>
                  <strong className="font-extrabold">EduAI</strong>
                </span>
              </Link>
            </div>

            {/* right links + mobile toggle */}
            <div className="flex items-center gap-3">
              <ul className="hidden sm:flex items-center gap-2">
                {navRight.map((item) => (
                  <li key={item.label}>
                    {item.action ? (
                      <button
                        onClick={item.action}
                        className="px-3 py-2 rounded-lg text-sm font-bold transition text-slate-800 hover:text-orange-600 hover:bg-orange-50 bg-transparent border-none cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ) : (
                      <Link
                        to={item.to}
                        className={`px-3 py-2 rounded-lg text-sm font-bold transition
                          ${location.pathname === item.to 
                            ? 'text-orange-600 bg-orange-50' 
                            : 'text-slate-800 hover:text-orange-600 hover:bg-orange-50'
                          }`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              {/* mobile hamburger */}
              <button
                className="sm:hidden inline-flex p-2 rounded-lg bg-white/30 hover:bg-white/40 border border-white/40"
                aria-label="Toggle menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
              >
                <svg className="w-5 h-5 text-slate-800" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  {open ? (
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile dropdown overlay */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        className={`fixed inset-x-2 sm:inset-x-4 top-[92px] z-40 sm:hidden transition-all duration-300 ${open ? "opacity-100 max-h-96" : "opacity-0 max-h-0 pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div className="bg-white/75 backdrop-blur-md border border-white/60 rounded-2xl p-4 shadow-md">
          {/* Logo at top of mobile menu */}
          <div className="mb-3 flex items-center justify-center">
            <Link to="/" onClick={() => setOpen(false)} className="inline-flex items-center gap-3 no-underline hover:opacity-90 transition-opacity">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(255,175,64,0.10), rgba(255,140,0,0.06))",
                }}
              >
                <span className="text-orange-600 font-extrabold text-sm tracking-tight select-none" style={{ fontFamily: "'Poppins', 'Inter', sans-serif" }}>
                  EDU
                </span>
              </div>
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            {navLeft.map((item, idx) => (
              <Link
                key={item.label}
                ref={idx === 0 ? firstMobileLinkRef : null}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-bold transition
                  ${location.pathname === item.to 
                    ? 'text-orange-600 bg-orange-50' 
                    : 'text-slate-800 hover:bg-orange-50 hover:text-orange-600'
                  }`}
              >
                {item.label}
              </Link>
            ))}
            {navRight.map((item) => (
              <React.Fragment key={item.label}>
                {item.action ? (
                  <button
                    onClick={item.action}
                    className="block w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition text-slate-800 hover:bg-orange-50 hover:text-orange-600 bg-transparent border-none cursor-pointer"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={`block px-3 py-2 rounded-lg text-sm font-bold transition
                      ${location.pathname === item.to 
                        ? 'text-orange-600 bg-orange-50' 
                        : 'text-slate-800 hover:bg-orange-50 hover:text-orange-600'
                      }`}
                  >
                    {item.label}
                  </Link>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* prefers-reduced-motion */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          nav,
          .transition-all {
            transition: none !important;
          }
        }
      `}</style>
    </>
  );
}
