import React, { useEffect, useRef, useState, useCallback } from "react";
import Marquee from "react-fast-marquee";

const phrases = [
  "AI Tutor",
  "Interactive",
  "EdTech",
  "Digital",
  "Smart Learn",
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

  // Define compute function at component level with useCallback
  const compute = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    
    const width = el.clientWidth || window.innerWidth;
    // On mobile, use larger font for better readability; on desktop scale normally
    const fontSizeCalc = width < 640 ? width * 0.035 : width * 0.04;
    const fontSize = Math.round(Math.max(15, Math.min(30, fontSizeCalc)));
    const gapPx = Math.round(fontSize * GAP_MULTIPLIER);
    // Enforce larger gap on mobile screens to ensure clear separation and prevent cutting
    const adjustedGap = width < 640 ? Math.max(100, gapPx) : gapPx;
    // Smaller container height for mobile, larger for desktop
    const containerHeight = width < 640 ? Math.ceil(fontSize * 2.2) : Math.ceil(fontSize * 4.2);
    // On mobile, increase marquee width to fit all phrases with gaps
    const marqueeWidth = width < 640 ? "150%" : "100%";

    const baseSpeed = 60;
    const speed =
      width < 640
        ? Math.round(baseSpeed * 0.65)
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
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    // Simple debounce without hook
    let timeoutId = null;
    const debouncedCompute = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(compute, 150);
    };

    compute(); // Initial computation
    const ro = new ResizeObserver(debouncedCompute);
    ro.observe(el);
    window.addEventListener("orientationchange", debouncedCompute);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      ro.disconnect();
      window.removeEventListener("orientationchange", debouncedCompute);
    };
  }, [compute]);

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
        style={{ height: containerHeight, minHeight: 60, width: marqueeWidth }}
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
