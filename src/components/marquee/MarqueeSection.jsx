import React, { useEffect, useRef, useState } from "react";
import Marquee from "react-fast-marquee";

const phrases = [
  "AI Tutor",
  "Interactive",
  "EdTech",
  "Digital",
  "Smart Learning",
];

function MarqueeSection() {
  const containerRef = useRef(null);
  // Adjust this to control spacing between words (increase for bigger gaps)
  const GAP_MULTIPLIER = 4.5;

  const [settings, setSettings] = useState({
    speed: 60,
    gapPx: 48,
    gradient: true,
    gradientWidth: 60,
    fontSize: 20,
    containerHeight: 100,
    marqueeWidth: "100%",
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    const compute = () => {
      const width = el.clientWidth || window.innerWidth;
      // On mobile, use slightly larger font for better readability; on desktop scale normally
      const fontSizeCalc = width < 420 ? width * 0.028 : width * 0.04;
      const fontSize = Math.round(Math.max(13, Math.min(30, fontSizeCalc)));
      const gapPx = Math.round(fontSize * GAP_MULTIPLIER);
      // enforce even larger gap on mobile screens to ensure clear separation and prevent cutting
      const adjustedGap = width < 420 ? Math.max(80, gapPx) : width < 640 ? Math.max(gapPx, 56) : gapPx;
      // Adjust container height: smaller for mobile, larger for desktop
      const containerHeight = width < 640 ? Math.ceil(fontSize * 2.5) : Math.ceil(fontSize * 4.2);
      // On mobile, increase marquee width to fit all phrases with gaps
      const marqueeWidth = width < 640 ? "120%" : "100%";

      const baseSpeed = 60;
      const speed =
        width < 420
          ? Math.round(baseSpeed * 0.6)
          : width < 640
          ? Math.round(baseSpeed * 0.8)
          : baseSpeed;

      const gradient = width >= 640;
      const gradientWidth = gradient ? 60 : 0;

      setSettings({
        speed,
        gapPx: adjustedGap,
        gradient,
        gradientWidth,
        fontSize,
        containerHeight,
        marqueeWidth,
      });
    };

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    window.addEventListener("orientationchange", compute);

    return () => {
      ro.disconnect();
      window.removeEventListener("orientationchange", compute);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const { speed, gapPx, gradient, gradientWidth, fontSize, containerHeight, marqueeWidth } =
    settings;

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden"
      style={{
        background: "linear-gradient(90deg,#fb923c,#f97316)",
        padding: "12px 0",
      }}
    >
      <div
        className="w-full overflow-hidden"
        style={{ height: containerHeight, minHeight: 80, width: marqueeWidth }}
      >
        <Marquee
          gradient={gradient}
          gradientWidth={gradientWidth}
          gradientColor={[251, 146, 60]}
          speed={speed}
          pauseOnHover={true}
          className="h-full"
        >
          {phrases.map((phrase, index) => (
            <span
              key={index}
              className="font-bold text-white"
              style={{
                fontFamily: "'Poppins','Inter', sans-serif",
                fontSize,
                lineHeight: 1.3,
                display: "inline-block",
                whiteSpace: "nowrap",
                marginRight: gapPx,
                verticalAlign: "middle",
              }}
            >
              ✦ {phrase} ✦
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

export default MarqueeSection;
