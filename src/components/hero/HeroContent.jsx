const CTA_URL = 'https://edu-ai-lac.vercel.app/'; // replace with your redirect URL

function HeroContent() {
  return (
  <div className="relative z-10 text-center max-w-4xl px-6 mt-12 sm:mt-0">
      <h1 className="text-4xl sm:text-6xl md:text-8xl font-black leading-tight sm:leading-tight mb-5 sm:mb-6">
        Turn <span className="text-orange-500">Study</span>
        <br />
        into <span className="text-orange-500">Progress.</span>
      </h1>

      <p className="text-base sm:text-lg md:text-2xl text-gray-700 mb-6 sm:mb-8 font-serif italic max-w-3xl mx-auto leading-relaxed my-12 sm:mt-0">
        EduAI helps middle-schoolers learn smarter with lessons, quizzes, and personalised help tailored just for them.
      </p>

      {/* CTA: full-width on small screens for comfortable tapping */}
      <a
        href={CTA_URL}
        target="_blank"
        rel="noopener noreferrer"
  className="block sm:inline-block w-full sm:w-auto px-6 py-4 bg-orange-500 text-white text-lg font-semibold rounded-full hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl text-center mt-10 sm:mt-0"
        aria-label="Begin Your Journey"
      >
        Begin Your Journey
      </a>
    </div>
  );
}

export default HeroContent;