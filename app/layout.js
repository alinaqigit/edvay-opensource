import '../styles/globals.css';
import NavbarClient from '../components/layout/Navbar';
import FooterClient from '../components/layout/Footer';
import { AuthProvider } from '../contexts/AuthContext';
import { OrganizationSchema } from '../components/seo/OrganizationSchema';

const BASE_URL = 'https://edvay.com';

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Edvay - AI-Powered Learning Platform | 10x Your Learning',
    template: '%s | Edvay',
  },
  description:
    'Personalized AI tutoring for students of all ages. Adaptive explanations, visual learning, voice input/output in 100+ languages. Join 50,000+ learners transforming their education.',
  keywords: [
    'AI education',
    'online tutoring',
    'personalized learning',
    'AI tutor',
    'education technology',
    'student learning',
    'adaptive learning',
    'AI homework help',
    'visual learning',
    'voice learning',
    'multilingual education',
    'edtech',
  ],
  authors: [{ name: 'Edvay Team' }],
  creator: 'Edvay',
  publisher: 'Edvay',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'Edvay',
    title: 'Edvay - AI-Powered Learning Platform | 10x Your Learning',
    description:
      'Personalized AI tutoring for students of all ages. Adaptive explanations, visual learning, voice input/output in 100+ languages.',
    images: [
      {
        url: '/opengraph-image.png',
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
      'Personalized AI tutoring for students. Adaptive explanations, visual learning, voice input/output in 100+ languages.',
    images: ['/opengraph-image.png'],
    creator: '@edvay',
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: '/images/logo.ico',
    shortcut: '/images/logo-192.png',
    apple: '/images/logo-apple.png',
  },
};

export const ogImage = `${BASE_URL}/opengraph-image.png`;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="google93f3a3d9a764531a" />
        <OrganizationSchema />
      </head>
      <body className="min-h-screen">
        <AuthProvider>
          <NavbarClient />
          <main>{children}</main>
          <FooterClient />
        </AuthProvider>
      </body>
    </html>
  );
}
