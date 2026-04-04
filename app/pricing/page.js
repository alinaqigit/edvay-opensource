import PricingSection from '../../components/pricing/PricingSection';

const BASE_URL = 'https://edvay.com';

export const metadata = {
  title: 'Pricing Plans - Edvay for Students & Schools',
  description:
    'Transparent pricing for AI-powered learning. Plans from $15/month for learners to custom campus solutions for schools. 14-day free trial, no credit card required.',
  keywords: [
    'Edvay pricing',
    'AI tutoring cost',
    'online learning subscription',
    'education platform pricing',
    'school AI solutions',
    'personalized learning cost',
    'student tutoring plans',
  ],
  openGraph: {
    title: 'Pricing - Edvay for Students & Schools',
    description:
      'Transparent pricing for AI-powered learning. Plans from $15/month. Custom solutions for schools. Start your 14-day free trial today.',
    url: `${BASE_URL}/pricing`,
    siteName: 'Edvay',
    type: 'website',
    images: [
      {
        url: '/images/og-pricing.png',
        width: 1200,
        height: 630,
        alt: 'Edvay Pricing Plans',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing - Edvay for Students & Schools',
    description: 'Transparent pricing for AI-powered learning. Plans from $15/month. Start your 14-day free trial.',
    images: ['/images/og-pricing.png'],
  },
  alternates: {
    canonical: `${BASE_URL}/pricing`,
  },
};

export default function Pricing() {
  return <PricingSection />;
}
