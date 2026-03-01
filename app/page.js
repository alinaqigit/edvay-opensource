import HeroSection from '../components/hero/HeroSection';
import FeaturesSection from '../components/features/FeaturesSection';
import ContactSection from '../components/contact/ContactSection';
import MarqueeSection from '../components/marquee/MarqueeSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <FeaturesSection />
      <ContactSection />
    </>
  );
}
