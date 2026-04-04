import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Edvay - AI-Powered Learning Platform';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          backgroundColor: '#fafaf9',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '60%',
            background: 'linear-gradient(135deg, #ffedd5 0%, #fed7aa 50%, #fecaca 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '10%',
            width: 120,
            height: 120,
            backgroundColor: '#f97316',
            borderRadius: '24px',
            transform: 'rotate(-15deg)',
            opacity: 0.6,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '20%',
            right: '15%',
            width: 80,
            height: 80,
            backgroundColor: '#ea580c',
            borderRadius: '50%',
            opacity: 0.4,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '30%',
            right: '25%',
            width: 60,
            height: 60,
            backgroundColor: '#fb923c',
            borderRadius: '16px',
            transform: 'rotate(25deg)',
            opacity: 0.5,
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            padding: '40px',
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              marginBottom: 32,
            }}
          >
            <div
              style={{
                width: 90,
                height: 90,
                backgroundColor: '#f97316',
                borderRadius: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 48,
                fontWeight: 'bold',
                boxShadow: '0 25px 50px -12px rgba(249, 115, 22, 0.4)',
              }}
            >
              E
            </div>
            <span style={{ color: '#1c1917', fontSize: 80, fontWeight: 800, letterSpacing: '-0.02em' }}>
              Edvay
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{ color: '#57534e', fontSize: 32, fontWeight: 500 }}>
              AI-Powered Learning Platform
            </span>
            <span style={{ color: '#78716c', fontSize: 24 }}>
              10x Your Learning for the Age of AI
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 16,
              marginTop: 40,
            }}
          >
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: 12,
                padding: '12px 24px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span style={{ color: '#f97316', fontSize: 20, fontWeight: 600 }}>50K+</span>
              <span style={{ color: '#78716c', fontSize: 16 }}>Learners</span>
            </div>
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: 12,
                padding: '12px 24px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span style={{ color: '#f97316', fontSize: 20, fontWeight: 600 }}>100+</span>
              <span style={{ color: '#78716c', fontSize: 16 }}>Languages</span>
            </div>
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: 12,
                padding: '12px 24px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span style={{ color: '#f97316', fontSize: 20, fontWeight: 600 }}>AI</span>
              <span style={{ color: '#78716c', fontSize: 16 }}>Tutor</span>
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 24,
            right: 40,
            color: '#a8a29e',
            fontSize: 20,
            fontWeight: 500,
          }}
        >
          edvay.com
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
