import AboutView from '@/views/About';

const BASE_URL = 'https://edvay.com';

export const metadata = {
  title: 'About Edvay - Our Mission to Transform Education with AI',
  description:
    'Learn about Edvay\'s mission to revolutionize education through AI. Our vision is to make personalized learning accessible to everyone through adaptive technology.',
  keywords: [
    'about Edvay',
    'AI education company',
    'edtech company',
    'personalized learning platform',
    'education technology',
  ],
  openGraph: {
    title: 'About Edvay - Our Mission',
    description:
      'Learn about Edvay\'s mission to revolutionize education through AI. Making personalized learning accessible to everyone.',
    url: `${BASE_URL}/about`,
    siteName: 'Edvay',
    type: 'website',
    images: [
      {
        url: '/images/og-about.png',
        width: 1200,
        height: 630,
        alt: 'About Edvay',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Edvay - Our Mission',
    description: 'Learn about Edvay\'s mission to revolutionize education through AI.',
    images: ['/images/og-about.png'],
  },
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
};

export default function About() {
  return <AboutView />;
}
