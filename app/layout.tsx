import '../styles/globals.css';
import { Outfit, Fredoka, Nunito, JetBrains_Mono } from 'next/font/google';
import { AuthProvider } from '../contexts/AuthContext';
import { OrganizationSchema } from '../components/seo/OrganizationSchema';
import RouteShell from '../components/layout/RouteShell';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const fredoka = Fredoka({
  subsets: ['latin'],
  variable: '--font-fredoka',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
  preload: false,
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: false,
});

const preloaderStateScript = `
  (function() {
    try {
      var path = location.pathname;
      var marketing = path === '/' || path === '/b2b' || path === '/land' || path === '/careers';
      var seen = sessionStorage.getItem('edvay-preloader-seen') === 'true';
      var target = document.body;
      if (!target) return;
      if (!marketing || seen) {
        target.classList.add('preloader-seen', 'preloader-skipped');
      } else {
        target.classList.add('preloader-pending');
      }
    } catch (e) {
      if (document.body) document.body.classList.add('preloader-pending');
    }
  })();
`;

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
  authors: [{ name: 'EdTeam' }],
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
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${fredoka.variable} ${nunito.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <meta name="google-site-verification" content="google93f3a3d9a764531a" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <OrganizationSchema />
      </head>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: preloaderStateScript }} />
        <noscript>
          <h1>Edvay — The Future of Learning, Simplified</h1>
          <p>Interactive courses, AI-powered learning paths, and gamified education. Master any skill with Edvay.</p>
          <p>
            <a href="/">Go to homepage</a> · <a href="/b2b">Enterprise</a> · <a href="/careers">Careers</a>
          </p>
        </noscript>
        <AuthProvider>
          <RouteShell>
            {children}
          </RouteShell>
        </AuthProvider>
      </body>
    </html>
  );
}
