const CTA_URL = 'https://edu-ai-lac.vercel.app/'; // replace with your redirect URL

function HeroContent() {
  return (
    <div className="relative z-10 text-center max-w-4xl px-6 sm:px-6">
      {/* "The Future of Learning" Tag */}
      {/* <div className="inline-flex items-center gap-2 px-4 py-2 mb-0 sm:mb-8 bg-gradient-to-r from-orange-100 to-pink-100 border-2 border-orange-200 rounded-full shadow-sm">
        <svg 
          className="w-4 h-4 text-orange-500" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M13 10V3L4 14h7v7l9-11h-7z" 
          />
        </svg>
        <span className="text-sm sm:text-base font-semibold text-orange-600 tracking-wide">
          The Future of Learning
        </span>
      </div> */}

      {/* Main Heading - Larger on mobile */}
      <h1 className="text-6xl sm:text-6xl md:text-8xl font-black leading-tight mb-6 sm:mb-6">
        Turn <span className="text-orange-500">Study</span>
        <br />
        into <span className="text-orange-500">Progress.</span>
      </h1>

      {/* Description - Better spacing and size on mobile */}
      <p className="text-lg sm:text-lg md:text-2xl text-gray-700 mb-8 sm:mb-8 font-serif italic max-w-2xl mx-auto leading-relaxed">
        EduAI helps middle-schoolers learn smarter with lessons, quizzes, and personalised help tailored just for them.
      </p>

      {/* CTA Button - More prominent on mobile */}
      <a
        href={CTA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 sm:px-6 sm:py-4 bg-orange-500 text-white text-xl sm:text-lg font-bold rounded-full hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
        aria-label="Begin Your Journey"
      >
        <span>Begin Your Journey</span>
        <svg 
          className="w-5 h-5" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2.5} 
            d="M13 7l5 5m0 0l-5 5m5-5H6" 
          />
        </svg>
      </a>
    </div>
  );
}

export default HeroContent;