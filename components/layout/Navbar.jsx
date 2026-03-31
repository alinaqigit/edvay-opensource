'use client';

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useThrottle } from "../../hooks/useThrottle";
import { useAuth } from "../../contexts/AuthContext";

const logo = "/images/logo.webp";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout, loading } = useAuth();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 8);
  }, []);

  const throttledScroll = useThrottle(handleScroll, 100);

  useEffect(() => {
    window.addEventListener("scroll", throttledScroll, { passive: true });
    return () => window.removeEventListener("scroll", throttledScroll);
  }, [throttledScroll]);

  const firstMobileLinkRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    if (open) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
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

  const scrollToSection = useCallback((sectionId) => {
    setOpen(false);
    if (pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await logout();
      setOpen(false);
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleAuthClick = () => {
    setOpen(false);
    router.push("/auth?redirectTo=/waitlist");
  };

  const handleWaitlistClick = () => {
    setOpen(false);
    if (isAuthenticated) {
      router.push("/waitlist");
    } else {
      router.push("/auth?redirectTo=/waitlist");
    }
  };

  const navLeft = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ];
  const navRight = [
    { label: "Features", action: () => scrollToSection("features-section") },
    { label: "Contact", action: () => scrollToSection("contact") },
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
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <ul className="hidden sm:flex items-center gap-2">
              {navLeft.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`px-3 py-2 rounded-lg text-sm font-bold transition
                      ${pathname === item.href 
                        ? 'text-orange-600 bg-orange-50' 
                        : 'text-slate-800 hover:text-orange-600 hover:bg-orange-50'
                      }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex-1 flex justify-start sm:justify-center items-center">
              <Link href="/" className="inline-flex items-center gap-3 no-underline hover:opacity-90 transition-opacity">
                <img 
                  src={logo} 
                  alt="Edvay Logo" 
                  className="w-12 h-12 object-contain rounded-xl shadow-md" 
                />
                <span className="text-slate-800 font-semibold text-base pl-2 sm:pl-0">
                  <strong className="font-extrabold">Edvay</strong>
                </span>
              </Link>
            </div>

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
                        href={item.href}
                        className={`px-3 py-2 rounded-lg text-sm font-bold transition
                          ${pathname === item.href 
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

              {!loading && (
                <div className="hidden sm:flex items-center gap-2">
                  {isAuthenticated ? (
                    <>
                      <button
                        onClick={handleWaitlistClick}
                        className="px-4 py-2 rounded-lg text-sm font-bold transition bg-orange-500 text-white hover:bg-orange-600"
                      >
                        Waitlist
                      </button>
                      <div className="relative group">
                        <button className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm">
                          {user?.user_metadata?.full_name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                        </button>
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                          <div className="p-3 border-b border-slate-100">
                            <p className="font-semibold text-slate-900 text-sm truncate">
                              {user?.user_metadata?.full_name || 'User'}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {user?.email}
                            </p>
                          </div>
                          <div className="p-2">
                            <button
                              onClick={handleLogout}
                              className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                            >
                              Sign Out
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <button
                      onClick={handleAuthClick}
                      className="px-4 py-2 rounded-lg text-sm font-bold transition bg-orange-500 text-white hover:bg-orange-600"
                    >
                      Sign In
                    </button>
                  )}
                </div>
              )}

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

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        className={`fixed inset-x-2 sm:inset-x-4 top-[92px] z-40 sm:hidden transition-all duration-300 ${open ? "opacity-100 max-h-96" : "opacity-0 max-h-0 pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div className="bg-white/75 backdrop-blur-md border border-white/60 rounded-2xl p-4 shadow-md">
          <div className="mb-3 flex items-center justify-center">
            <Link href="/" onClick={() => setOpen(false)} className="inline-flex items-center gap-3 no-underline hover:opacity-90 transition-opacity">
              <img 
                src={logo} 
                alt="Edvay Logo" 
                className="w-10 h-10 object-contain rounded-lg shadow-md" 
              />
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            {navLeft.map((item, idx) => (
              <Link
                key={item.label}
                ref={idx === 0 ? firstMobileLinkRef : null}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-bold transition
                  ${pathname === item.href 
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
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block px-3 py-2 rounded-lg text-sm font-bold transition
                      ${pathname === item.href 
                        ? 'text-orange-600 bg-orange-50' 
                        : 'text-slate-800 hover:bg-orange-50 hover:text-orange-600'
                      }`}
                  >
                    {item.label}
                  </Link>
                )}
              </React.Fragment>
            ))}

            <div className="border-t border-slate-200 my-2 pt-2">
              {isAuthenticated ? (
                <>
                  <button
                    onClick={handleWaitlistClick}
                    className="w-full block px-3 py-2 rounded-lg text-sm font-bold transition bg-orange-500 text-white hover:bg-orange-600 text-center"
                  >
                    Waitlist
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full block px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-red-600 hover:bg-red-50 transition text-center mt-1"
                  >
                    Sign Out ({user?.user_metadata?.full_name?.split(' ')[0] || user?.email?.split('@')[0]})
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAuthClick}
                  className="w-full block px-3 py-2 rounded-lg text-sm font-bold transition bg-orange-500 text-white hover:bg-orange-600 text-center"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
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
