import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Edvay - AI-Powered Learning Platform';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image({ params }) {
  const pageTitle = params.page || 'home';
  const titles = {
    home: 'AI-Powered Learning Platform',
    about: 'About Us',
    features: 'AI Features',
    pricing: 'Pricing Plans',
    contact: 'Contact Us',
    waitlist: 'Join Waitlist',
  };

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#fff7ed',
          backgroundImage: 'linear-gradient(to bottom right, #fef3c7, #fed7aa, #fecaca)',
          fontSize: 48,
          fontWeight: 'bold',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              backgroundColor: '#f97316',
              borderRadius: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: 40,
              fontWeight: 'bold',
            }}
          >
            E
          </div>
          <span style={{ color: '#1c1917', fontSize: 72 }}>Edvay</span>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ color: '#78716c', fontSize: 28, fontWeight: 'normal' }}>
            {titles[pageTitle] || 'AI-Powered Learning'}
          </span>
          <span style={{ color: '#a8a29e', fontSize: 24, fontWeight: 'normal' }}>
            edvay.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
