import Hero from '../components/new-ui/Hero';
import Bear from '../components/new-ui/Bear';
import Modes from '../components/new-ui/Modes';
import EdvayLLM from '../components/new-ui/EdvayLLM';
import WhatsComing from '../components/new-ui/WhatsComing';
import Testimonials from '../components/new-ui/Testimonials';
import CTA from '../components/new-ui/CTA';

const BASE_URL = 'https://edvay.com';

export const metadata = {
  title: 'Edvay - AI-Powered Learning Platform | 10x Your Learning',
  description:
    'Transform your learning with Edvay\'s AI tutor. Personalized explanations, visual learning, voice input/output, and study support in 100+ languages. Join 50,000+ learners.',
  keywords: [
    'AI tutor',
    'online learning',
    'personalized education',
    'homework help',
    'study app',
    'learning platform',
    'AI education',
    'student tutoring',
    'adaptive learning',
  ],
  openGraph: {
    title: 'Edvay - AI-Powered Learning Platform',
    description:
      'Transform your learning with Edvay\'s AI tutor. Personalized explanations, visual learning, voice input/output in 100+ languages.',
    url: BASE_URL,
    siteName: 'Edvay',
    type: 'website',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Edvay - AI-Powered Learning Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Edvay - AI-Powered Learning Platform',
    description:
      'Transform your learning with Edvay\'s AI tutor. Personalized explanations, visual learning, voice input/output in 100+ languages.',
    images: ['/images/og-image.png'],
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Bear />
      <Modes />
      <EdvayLLM />
      <WhatsComing />
      {/* <Testimonials /> */}
      <CTA />
    </main>
  );
}
