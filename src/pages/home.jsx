import HeroSection from '../components/hero/HeroSection';
import MarqueeSection from '../components/marquee/MarqueeSection';

function Home() {
  return (
    <div>
      <HeroSection />
      <MarqueeSection />
      
      {/* Add dummy section to enable scrolling */}
      <section className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4">Next Section</h2>
          <p className="text-xl text-gray-600">Scroll up to see objects return!</p>
        </div>
      </section>
    </div>
  );
}

export default Home;