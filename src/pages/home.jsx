import HeroSection from '../components/hero/HeroSection';
import MarqueeSection from '../components/marquee/MarqueeSection';
import ContactSection from '../components/contact/ContactSection';
import FeaturesSection from '../components/features/FeaturesSection';

function Home() {
  return (
    <div>
      <HeroSection />
      <MarqueeSection />

      <FeaturesSection />
      <ContactSection />
    </div>
  );
}

export default Home;