import type { Metadata } from 'next';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://edvay.com';
export const SITE_NAME = 'Edvay';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/favicon.svg`;

export interface SeoPageConfig {
  title: string;
  description: string;
  ogType?: string;
  jsonLdTypes: string[];
  index: boolean;
}

export const SEO_CONFIG: Record<string, SeoPageConfig> = {
  '/': {
    title: 'Edvay | The Future of Learning, Simplified',
    description:
      'Interactive courses, AI-powered learning paths, and a gamified experience. Master any skill with Edvay — personalized education that matches how you learn.',
    ogType: 'website',
    jsonLdTypes: ['Organization', 'WebSite', 'SoftwareApplication'],
    index: true,
  },
  '/b2b': {
    title: 'Edvay Enterprise | AI Infrastructure for Institutions',
    description:
      'Deploy private AI teachers, SOC2-ready infrastructure, and LMS integrations for schools, universities, and enterprise learning teams.',
    ogType: 'website',
    jsonLdTypes: ['Organization', 'WebSite'],
    index: true,
  },
  '/land': {
    title: 'Edvay for Teams | Gamified Learning Platform',
    description:
      'Enterprise-grade gamified learning with study buddies, AI tutoring, and analytics built for modern institutions.',
    ogType: 'website',
    jsonLdTypes: ['Organization', 'WebSite'],
    index: true,
  },
  '/careers': {
    title: 'Careers at Edvay | Build the Future of Learning',
    description:
      'Join Edvay and help make world-class education accessible, engaging, and fun for everyone, everywhere.',
    ogType: 'website',
    jsonLdTypes: ['Organization', 'WebSite'],
    index: true,
  },
  '/chat': {
    title: 'Edvay AI Chat | Learn with Bear',
    description: 'AI-powered chat and quiz learning with Edvay.',
    ogType: 'website',
    jsonLdTypes: ['Organization'],
    index: false,
  },
  '/signup': {
    title: 'Sign Up | Edvay',
    description: 'Create your Edvay account and start learning the fun way.',
    ogType: 'website',
    jsonLdTypes: ['Organization'],
    index: false,
  },
  '/careers/apply': {
    title: 'Apply | Edvay Careers',
    description: 'Apply for a role at Edvay.',
    ogType: 'website',
    jsonLdTypes: ['Organization'],
    index: false,
  },
};

export function getSeoConfig(pathname: string): SeoPageConfig {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return SEO_CONFIG[normalized] ?? {
    title: 'Edvay | The Future of Learning, Simplified',
    description: SEO_CONFIG['/'].description,
    ogType: 'website',
    jsonLdTypes: ['Organization', 'WebSite'],
    index: false,
  };
}

export function getCanonicalUrl(pathname: string): string {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const path = normalized === '/' ? '' : normalized;
  return `${SITE_URL}${path}`;
}

export function buildMetadata(pathname: string): Metadata {
  const seo = getSeoConfig(pathname);
  const canonical = getCanonicalUrl(pathname);

  return {
    title: seo.title,
    description: seo.description,
    robots: seo.index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    alternates: { canonical },
    openGraph: {
      siteName: SITE_NAME,
      title: seo.title,
      description: seo.description,
      url: canonical,
      type: 'website',
      images: [{ url: DEFAULT_OG_IMAGE }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
