import ContactSection from '../../components/contact/ContactSection';

const BASE_URL = 'https://edvay.com';

export const metadata = {
  title: 'Contact Us - Edvay',
  description:
    'Get in touch with the Edvay team. Questions about our AI learning platform, pricing for schools, or partnerships? We\'d love to hear from you!',
  keywords: [
    'contact Edvay',
    'Edvay support',
    'AI education contact',
    'school partnership',
    'Edvay help',
    'education technology support',
  ],
  openGraph: {
    title: 'Contact Us - Edvay',
    description:
      'Get in touch with the Edvay team. Questions about our AI learning platform, pricing for schools, or partnerships?',
    url: `${BASE_URL}/contact`,
    siteName: 'Edvay',
    type: 'website',
    images: [
      {
        url: '/images/og-contact.png',
        width: 1200,
        height: 630,
        alt: 'Contact Edvay',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us - Edvay',
    description: 'Get in touch with the Edvay team. We\'d love to hear from you!',
    images: ['/images/og-contact.png'],
  },
  alternates: {
    canonical: `${BASE_URL}/contact`,
  },
};

export default function Contact() {
  return <ContactSection />;
}
