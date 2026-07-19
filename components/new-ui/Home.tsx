"use client";
import React from 'react';
import Hero from './Hero';
import Bear from './Bear';
import Modes from './Modes';
import EdvayLLM from './EdvayLLM';
import WhatsComing from './WhatsComing';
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
      <Testimonials />
      <CTA />
    </main>
  );
}
