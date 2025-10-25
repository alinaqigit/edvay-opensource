import React, { useEffect, useRef, useState } from 'react';
import Marquee from 'react-fast-marquee';

const phrases = [
  "AI Tutor",
  "Adaptive",
  "Interactive",
  "EdTech",
  "Digital"
];

function MarqueeSection() {
  const containerRef = useRef(null);
  const [settings, setSettings] = useState({
    speed: 60,
    gapClass: 'mx-12',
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
      // Basic responsive heuristics — tune as needed
      // Tweak thresholds: make font smaller and increase container height for tiny screens
      if (width < 420) {
        // very small phones (make font tiny but increase height to accommodate font + padding)
        setSettings({ speed: 36, gapClass: 'mx-2', gradient: false, gradientWidth: 0, fontSize: 12, containerHeight: 64 });
      } else if (width < 480) {
        setSettings({ speed: 40, gapClass: 'mx-3', gradient: false, gradientWidth: 0, fontSize: 14, containerHeight: 68 });
      } else if (width < 640) {
        setSettings({ speed: 48, gapClass: 'mx-4 sm:mx-8', gradient: false, gradientWidth: 30, fontSize: 16, containerHeight: 72 });
      } else if (width < 900) {
        // 'sm' range: make the marquee a bit shorter and slightly smaller text
        setSettings({ speed: 50, gapClass: 'mx-4 sm:mx-8', gradient: false, gradientWidth: 30, fontSize: 16, containerHeight: 60 });
      } else {
        setSettings({ speed: 60, gapClass: 'mx-6 sm:mx-12', gradient: true, gradientWidth: 60, fontSize: 22, containerHeight: 80 });
      }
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

  return (
  // outer wrapper keeps overflow hidden and caps height so the marquee cannot create scrollbars
  <div ref={containerRef} className="w-full pt-6 pb-2 sm:py-4 overflow-hidden bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500">
      <div className="w-full overflow-hidden" style={{ height: settings.containerHeight }}>
        <Marquee
          gradient={settings.gradient}
          gradientWidth={settings.gradientWidth}
          gradientColor={[255, 255, 255]}
          speed={settings.speed}
          className="h-full"
          pauseOnHover={true}
          style={{ overflow: 'hidden' }}
        >
          {phrases.map((phrase, index) => (
            <div
              key={index}
              // gapClass may contain responsive classes — apply via template literal
              // flex-shrink-0 prevents the item from shrinking and forcing internal wrapping
              className={`${settings.gapClass} inline-flex items-center h-full flex-shrink-0`}
            >
              <span
                className="font-bold bg-clip-text text-white whitespace-nowrap"
                style={{ fontFamily: "'Poppins', 'Inter', sans-serif", display: 'inline-block', fontSize: settings.fontSize, lineHeight: 1.15, padding: '4px 0' }}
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