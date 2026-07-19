'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { getRouteConfig } from '@/config/routes';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const Preloader = dynamic(() => import('@/components/layout/Preloader'), {
  ssr: false,
  loading: () => null,
});

/** Marketing surfaces where the brand intro plays once per tab session. */
const PRELOADER_ROUTES = new Set(['/', '/b2b', '/land', '/careers']);

function markPreloaderSkipped() {
  // Clear any leftover html classes from earlier builds / HMR.
  document.documentElement.classList.remove(
    'preloader-pending',
    'preloader-seen',
    'preloader-skipped'
  );
  document.body.classList.remove('preloader-pending');
  document.body.classList.add('preloader-seen', 'preloader-skipped');
}

interface RouteShellProps {
  children: React.ReactNode;
}

export default function RouteShell({ children }: RouteShellProps) {
  const pathname = usePathname();
  const { navbar, footer } = getRouteConfig(pathname);
  const [playPreloader, setPlayPreloader] = useState(false);

  useEffect(() => {
    if (!PRELOADER_ROUTES.has(pathname)) {
      markPreloaderSkipped();
      setPlayPreloader(false);
      return;
    }

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem('edvay-preloader-seen') === 'true';
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      markPreloaderSkipped();
      setPlayPreloader(false);
      return;
    }

    document.body.classList.add('preloader-pending');
    document.body.classList.remove('preloader-seen', 'preloader-skipped');
    setPlayPreloader(true);
  }, [pathname]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {playPreloader && (
        <Preloader
          onComplete={() => {
            setPlayPreloader(false);
            document.body.classList.remove('preloader-pending');
            document.body.classList.add('preloader-seen');
          }}
        />
      )}
      {navbar && <Navbar />}
      {children}
      {footer && <Footer />}
    </>
  );
}
