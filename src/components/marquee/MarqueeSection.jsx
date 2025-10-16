import React from 'react';
import Marquee from 'react-fast-marquee';

const phrases = [
  "Personalized Learning",
  "Smart Education",
  "AI-Powered Tutoring",
  "Adaptive Learning",
  "Interactive Education",
  "Future of Learning",
  "Smart Assessment",
  "Digital Education"
];

function MarqueeSection() {
  return (
    <div className="w-full py-4 overflow-hidden bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500">
      <Marquee
        gradient={true}
        gradientWidth={100}
        gradientColor={[255, 255, 255]}
        speed={90}
        className="py-4"
      >
        {phrases.map((phrase, index) => (
          <div
            key={index}
            className="mx-12 inline-flex items-center"
          >
            <span 
              className="text-3xl font-bold bg-gradient-to-r from-orange-50 to-orange-50 bg-clip-text text-transparent"
              style={{ fontFamily: "'Poppins', 'Inter', sans-serif" }}
            >
              ✦ {phrase} ✦
            </span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}


export default MarqueeSection;