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
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    const compute = () => {
      const width = el.clientWidth || window.innerWidth;
      const fontSize = Math.round(Math.max(14, Math.min(30, width * 0.04)));
      const gapPx = Math.round(fontSize * GAP_MULTIPLIER);
      // ensure extra breathing room on very small screens
      const adjustedGap = width < 420 ? Math.max(gapPx, 36) : gapPx;
      const containerHeight = Math.ceil(fontSize * 3.5);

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

  const { speed, gapPx, gradient, gradientWidth, fontSize, containerHeight } =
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
        style={{ height: containerHeight, minHeight: 80 }}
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
