const CTA_URL = 'https://edu-ai-lac.vercel.app/'; // replace with your redirect URL

function HeroContent() {
  return (
    <div className="relative z-10 text-center max-w-4xl px-6">
      <h1 className="text-6xl md:text-8xl font-black leading-tight mb-6">
        Turn <span className="text-orange-500">Study</span>
        <br />
        into <span className="text-orange-500">Progress.</span> 
      </h1>
      
      <p className="text-xl md:text-2xl text-gray-700 mb-8 font-serif italic">
       EduAI helps middle-schoolers learn smarter with lessons, quizzes, and help tailored just for them.
      </p>
      
      <a
        href={CTA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block px-10 py-4 bg-orange-500 text-white text-lg font-semibold rounded-full hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        Begin Your Journey
      </a>
    </div>
  );
}

export default HeroContent;