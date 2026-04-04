import WaitlistSection from '../../components/waitlist/WaitlistSection';

const BASE_URL = 'https://edvay.com';

export const metadata = {
  title: 'Join the Waitlist - Be First to Experience Edvay',
  description:
    'Join the Edvay waitlist and be among the first to experience the future of AI-powered education. Get early access and exclusive benefits.',
  keywords: [
    'Edvay waitlist',
    'AI education early access',
    'personalized learning signup',
    'Edvay beta',
    'AI tutor waiting list',
  ],
  openGraph: {
    title: 'Join the Waitlist - Edvay',
    description:
      'Join the Edvay waitlist and be among the first to experience the future of AI-powered education. Get early access and exclusive benefits.',
    url: `${BASE_URL}/waitlist`,
    siteName: 'Edvay',
    type: 'website',
    images: [
      {
        url: '/images/og-waitlist.png',
        width: 1200,
        height: 630,
        alt: 'Join Edvay Waitlist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Join the Waitlist - Edvay',
    description: 'Be among the first to experience the future of AI-powered education. Join the Edvay waitlist.',
    images: ['/images/og-waitlist.png'],
  },
  alternates: {
    canonical: `${BASE_URL}/waitlist`,
  },
};

export default function Waitlist() {
  return <WaitlistSection />;
}
