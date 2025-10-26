import React, { useEffect, useRef, useState } from "react";
import Marquee from "react-fast-marquee";

const phrases = [
  "EdTech  ",
  "Digital  ",
  "Smart Learning  "
];

function MarqueeSection() {
  const containerRef = useRef(null);
  const [settings, setSettings] = useState({
    speed: 60,
    gapPx: 50,
    gradient: true,
    gradientWidth: 60,
    fontSize: 22,
    containerHeight: 80,
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    const compute = () => {
      const width = el.clientWidth || window.innerWidth;

      // increase font-size slightly for mobile + make height flexible
      const fontSize = Math.round(
        Math.max(14, Math.min(28, width * 0.045))
      );

      const gapPx = Math.round(fontSize * 2.4); // spacing between words
      const containerHeight = Math.ceil(fontSize * 2.2); // more breathing space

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
        gapPx,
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
  }, []);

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
      <div className="w-full overflow-hidden" style={{ height: containerHeight }}>
        <Marquee
          gradient={gradient}
          gradientWidth={gradientWidth}
          gradientColor={[255, 255, 255]}
          speed={speed}
          pauseOnHover={true}
          className="h-full"
          style={{ overflow: "hidden" }}
        >
          {phrases.map((phrase, index) => (
            <div
              key={index}
              style={{
                display: "inline-flex",
                alignItems: "center",
                flexShrink: 0,
                whiteSpace: "nowrap",
                marginRight: gapPx,
              }}
            >
              <span
                className="font-bold text-white"
                style={{
                  fontFamily: "'Poppins','Inter', sans-serif",
                  display: "inline-block",
                  fontSize,
                  lineHeight: 1.4, // gives room vertically
                  padding: "4px 0",
                }}
              >
                {phrase}   ✦   
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

export default MarqueeSection;
