import FeaturesSection from '../../components/features/FeaturesSection';

const BASE_URL = 'https://edvay.com';

export const metadata = {
  title: 'AI-Powered Features - Edvay Learning Platform',
  description:
    'Explore Edvay\'s powerful AI-driven features: adaptive explanations, visual learning, voice input/output, interactive tutoring, and personalized study plans for every student.',
  keywords: [
    'AI tutoring features',
    'adaptive learning',
    'visual learning',
    'voice learning',
    'interactive education',
    'personalized tutoring',
    'multi-language learning',
    'smart explanations',
  ],
  openGraph: {
    title: 'AI-Powered Features - Edvay',
    description:
      'Explore powerful AI-driven features that adapt to every student\'s unique learning journey. Voice input/output, visual learning, and more.',
    url: `${BASE_URL}/features`,
    siteName: 'Edvay',
    type: 'website',
    images: [
      {
        url: '/images/og-features.png',
        width: 1200,
        height: 630,
        alt: 'Edvay AI Features',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI-Powered Features - Edvay',
    description: 'Explore powerful AI-driven features that adapt to every student\'s unique learning journey.',
    images: ['/images/og-features.png'],
  },
  alternates: {
    canonical: `${BASE_URL}/features`,
  },
};

export default function Features() {
  return <FeaturesSection />;
}
