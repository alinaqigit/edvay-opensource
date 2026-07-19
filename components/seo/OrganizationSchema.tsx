import React from 'react';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Edvay',
  url: 'https://edvay.com',
  logo: 'https://edvay.com/images/logo.png',
  description:
    'Edvay is an AI-powered learning platform designed to 10x learning for the Age of AI. Personalized tutoring, visual learning, and voice support in 100+ languages.',
  foundingDate: '2024',
  sameAs: [
    'https://twitter.com/edvay',
    'https://linkedin.com/company/edvay',
    'https://github.com/edvay',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: 'support@edvay.com',
    availableLanguage: ['English'],
  },
  potentialAction: {
    '@type': 'SignUpAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://edvay.com/waitlist',
    },
    name: 'Join Waitlist',
  },
};

const softwareAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Edvay',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web, iOS, Android',
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '15',
    highPrice: '49',
    priceCurrency: 'USD',
    offerCount: '3',
  },
  description:
    'AI-powered personalized learning platform with adaptive tutoring, visual learning, and voice support for students of all ages.',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '1250',
    bestRating: '5',
  },
};

export function OrganizationSchema() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
    </>
  );
}
