"use client";

import { usePathname } from 'next/navigation';
import Navbar from '../components/new-ui/Navbar';
import Footer from '../components/new-ui/Footer';
import Preloader from '../components/new-ui/Preloader';
import { useState, useEffect } from 'react';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [loaded, setLoaded] = useState(false);

  const isChat = pathname === '/chat';
  const isSignup = pathname === '/signup';
  const isCareersApply = pathname === '/careers/apply';
  const isCareers = pathname === '/careers';
  const isB2B = pathname === '/b2b' || pathname === '/land';

  // Hides navbar/footer for specific routes, exactly matching App.jsx from Vite
  const showNavbar = !isChat && !isSignup && !isCareersApply;
  const showFooter = !isB2B && !isChat && !isSignup && !isCareersApply && !isCareers;

  return (
    <>
      {/* Preloader - globally active as in Vite */}
      <Preloader onComplete={() => setLoaded(true)} />

      <div style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.5s ease-in-out' }}>
        {showNavbar && <Navbar />}
        {children}
        {showFooter && <Footer />}
      </div>
    </>
  );
}
