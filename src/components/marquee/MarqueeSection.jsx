import React, { useEffect, useRef, useState } from 'react';
import Marquee from 'react-fast-marquee';

const phrases = [
  "AI Tutor",
  "Adaptive",
  "Interactive",
  "EdTech",
  "Digital",
  // add more phrases to test
];

function MarqueeSection() {
  const containerRef = useRef(null);
  const [settings, setSettings] = useState({
    speed: 60,
    gapPx: 24,
    gradient: true,
    gradientWidth: 60,
    fontSize: 22,
    containerHeight: 80
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    const compute = () => {
      const width = el.clientWidth || window.innerWidth;

      // compute a responsive fontSize from width (you can tweak coefficients)
      // clamp between 12 and 26 px
      const fontSize = Math.round(Math.max(12, Math.min(26, width * 0.035)));

      // lineHeight multiplier + vertical padding (so nothing gets clipped)
      const lineHeight = 1.2;
      const verticalPadding = 12; // top+bottom total padding
      const containerHeight = Math.ceil(fontSize * lineHeight + verticalPadding);

      // gap proportional to font size (keeps spacing consistent)
      const gapPx = Math.round(fontSize * 1.2); // tweak multiplier for more/less spacing

      // speed adjustment so items don't look too slow/fast on tiny screens
      const baseSpeed = 60;
      const speed = width < 420 ? Math.round(baseSpeed * 0.6)
                 : width < 640 ? Math.round(baseSpeed * 0.8)
                 : baseSpeed;

      // gradient off for very small widths (saves visual clipping)
      const gradient = width >= 640;
      const gradientWidth = gradient ? 60 : 0;

      setSettings({ speed, gapPx, gradient, gradientWidth, fontSize, containerHeight });
    };

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    window.addEventListener('orientationchange', compute);
    return () => {
      ro.disconnect();
      window.removeEventListener('orientationchange', compute);
    };
  }, []);

  const { speed, gapPx, gradient, gradientWidth, fontSize, containerHeight } = settings;

  return (
    <div
      ref={containerRef}
      className="w-full pt-4 pb-2 overflow-hidden"
      style={{ background: 'linear-gradient(90deg,#fb923c,#fb923c,#f97316)' }}
    >
      <div className="w-full overflow-hidden" style={{ height: containerHeight }}>
        <Marquee
          gradient={gradient}
          gradientWidth={gradientWidth}
          gradientColor={[255, 255, 255]}
          speed={speed}
          pauseOnHover={true}
          className="h-full"
          style={{ overflow: 'hidden' }}
        >
          {phrases.map((phrase, index) => (
            <div
              key={index}
              // use inline marginRight for predictable gaps
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: '100%',
                marginRight: gapPx,
                flexShrink: 0,
                whiteSpace: 'nowrap'
              }}
            >
              <span
                className="font-bold text-white"
                style={{
                  fontFamily: "'Poppins','Inter', sans-serif",
                  display: 'inline-block',
                  fontSize: fontSize,
                  lineHeight: 1.15,
                  padding: '4px 0',
                  textTransform: 'none'
                }}
              >
                ✦ {phrase} ✦
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

export default MarqueeSection;
