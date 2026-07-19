'use client';

import { lazy, Suspense } from 'react';
import Hero from '@/components/home/Hero';

const Bear = lazy(() => import('../components/home/Bear'));
const Modes = lazy(() => import('../components/home/Modes'));
const EdvayLLM = lazy(() => import('../components/home/EdvayLLM'));
const WhatsComing = lazy(() => import('../components/home/WhatsComing'));
const Testimonials = lazy(() => import('../components/home/Testimonials'));
const CTA = lazy(() => import('../components/home/CTA'));

function LazySection({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <LazySection>
        <Bear />
      </LazySection>
      <LazySection>
        <Modes />
      </LazySection>
      <LazySection>
        <EdvayLLM />
      </LazySection>
      <LazySection>
        <WhatsComing />
      </LazySection>
      {/* <LazySection>
        <Testimonials />
      </LazySection> */}
      <LazySection>
        <CTA />
      </LazySection>
    </main>
  );
}
