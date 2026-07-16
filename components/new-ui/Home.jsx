"use client";
import Hero from './Hero';
import Bear from './Bear';
import Modes from './Modes';
import EdvayLLM from './EdvayLLM';
import WhatsComing from './WhatsComing';
import LogoWall from './LogoWall';
import Features from './Features';
import Buddies from './Buddies';
import HowItWorks from './HowItWorks';
import Dashboard from './Dashboard';
import Testimonials from './Testimonials';
import CTA from './CTA';

export default function Home() {
  return (
    <main>
      <Hero />
      <Bear />
      <Modes />
      <EdvayLLM />
      <WhatsComing />
      {/* <LogoWall />
      <Features />
      <Buddies />
      <HowItWorks />
      <Dashboard /> */}
      <Testimonials />
      <CTA />
    </main>
  );
}
