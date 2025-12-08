import { useRef, useLayoutEffect, useMemo } from 'react';
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroContent from './HeroContent';
import FloatingObject from './FloatingObjects';

// Import your illustrations
import robot from '../../assets/Illustrations/optimized/robo.webp';
import brain from '../../assets/Illustrations/optimized/brain2.webp';
import pencilImg from '../../assets/Illustrations/optimized/tl.webp';
import openbook from '../../assets/Illustrations/optimized/open-book.webp';
import bookImg from '../../assets/Illustrations/optimized/books.webp';

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

function HeroSection() {
  const heroRef = useRef(null);

  // Memoize objects array to prevent recreation on every render
  const objects = useMemo(() => [
    { 
      id: 1, 
      src: robot, 
      position: 'top-[8%] left-[15%] sm:top-[12%] sm:left-[22%]', 
      size: 'w-16 h-16 sm:w-56 sm:h-56', 
      rotation: 0, 
      side: 'left', 
      delay: 1 
    },
    { 
      id: 2, 
      src: brain, 
      position: 'bottom-[15%] left-[8%] sm:bottom-12 sm:left-[25%]', 
      size: 'w-14 h-14 sm:w-40 sm:h-40', 
      rotation: 0, 
      side: 'left', 
      delay: 2 
    },
    { 
      id: 3, 
      src: pencilImg, 
      position: 'top-[10%] right-[12%] sm:top-32 sm:right-[22%]', 
      size: 'w-16 h-16 sm:w-56 sm:h-56', 
      rotation: 20, 
      side: 'right', 
      delay: 3 
    },
    { 
      id: 4, 
      src: openbook, 
      position: 'bottom-[18%] right-[10%] sm:bottom-10 sm:right-[30%]', 
      size: 'w-20 h-20 sm:w-52 sm:h-52', 
      rotation: 0, 
      side: 'right', 
      delay: 4 
    },
    { 
      id: 5, 
      src: bookImg, 
      position: ' bottom-[18%] right-[10%] sm:top-[72%] sm:right-[42%]', 
      size: 'w-40 h-40', 
      rotation: 0, 
      side: 'center', 
      delay: 6 
    }
  ], []);

  useLayoutEffect(() => {
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let mm;
    let ctx;

    // Optimized function to get visible object element - cached per id
    const visibleElementCache = new Map();
    const getVisibleObject = (id) => {
      // Check cache first
      if (visibleElementCache.has(id)) {
        const cached = visibleElementCache.get(id);
        if (cached && cached.isConnected) return cached;
      }

      const els = document.querySelectorAll(`[id="object-${id}"]`);
      if (!els || els.length === 0) return null;
      
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (el.offsetParent !== null) {
          visibleElementCache.set(id, el);
          return el;
        }
        const style = window.getComputedStyle(el);
        if (style && style.display !== 'none' && style.visibility !== 'hidden') {
          visibleElementCache.set(id, el);
          return el;
        }
      }
      
      const fallback = els[0];
      visibleElementCache.set(id, fallback);
      return fallback;
    };

    const init = () => {
      if (!heroRef.current) {
        requestAnimationFrame(init);
        return;
      }

      mm = gsap.matchMedia();

      ctx = gsap.context(() => {
        mm.add({ isDesktop: '(min-width: 640px)', isMobile: '(max-width: 639px)' }, (context) => {
          const { isDesktop, isMobile } = context.conditions;

          try { ScrollTrigger.getAll().forEach(trigger => { if (trigger.trigger === heroRef.current) trigger.kill(); }); } catch (e) {}

          if (prefersReduced) {
            objects.forEach((obj) => {
              const el = getVisibleObject(obj.id);
              if (!el) return;
              gsap.to(el, { y: '+=6', duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: obj.delay * 0.05 });
            });
            return () => {};
          }

          if (isDesktop) {
            objects.forEach((obj) => {
              const element = getVisibleObject(obj.id);
              if (!element) return;

              gsap.to(element, { y: '+=20', duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: obj.delay * 0.1 });

              const commonConfig = {
                scrollTrigger: {
                  trigger: heroRef.current,
                  start: 'top 30%',
                  end: 'bottom 70%',
                  scrub: 2,
                  toggleActions: 'play reverse play reverse',
                  markers: false
                },
                ease: 'power2.inOut'
              };

              const animations = {
                1: { x: '-30vw', y: '5vh', rotation: -15, scale: 0.85, opacity: 1 },
                2: { x: '-25vw', y: '-10vh', rotation: 15, scale: 0.9, opacity: 1 },
                3: { x: '35vw', y: '-8vh', rotation: obj.rotation + 25, scale: 0.95, opacity: 1 },
                4: { x: '28vw', y: '12vh', rotation: -10, scale: 0.8, opacity: 1 },
                5: { y: '15vh', x: '-5vw', rotation: 15, scale: 0.9, opacity: 1 }
              };

              gsap.fromTo(element, { x: 0, y: 0, opacity: 1, scale: 1, rotation: obj.rotation }, { ...commonConfig, ...animations[obj.id], duration: 1.5 });
            });
            return () => {};
          }

          if (isMobile) {
            objects.forEach((obj) => {
              const element = getVisibleObject(obj.id);
              if (!element) return;

              // Gentler floating animation on mobile
              gsap.to(element, { y: '+=5', duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: obj.delay * 0.08 });

              const mobileConfig = {
                scrollTrigger: {
                  trigger: heroRef.current,
                  start: 'top top',
                  end: `+=${Math.round(window.innerHeight * 0.8)}`,
                  scrub: 2,
                  toggleActions: 'play reverse play reverse',
                  markers: false,
                  invalidateOnRefresh: true
                },
                ease: 'power2.out'
              };

              // Subtler mobile animations - objects move less aggressively
              const mobileAnimations = {
                1: { x: '-25vw', y: '-5vh', rotation: -10, scale: 0.7, opacity: 0.8 },
                2: { x: '20vw', y: '14vh', rotation: 10, scale: 0.75, opacity: 0.8 },
                3: { x: '25vw', y: '-5vh', rotation: obj.rotation + 15, scale: 0.7, opacity: 0.8 },
                4: { x: '-22vw', y: '14vh', rotation: -8, scale: 0.7, opacity: 0.8 },
                5: { x: '0vw', y: '12vh', rotation: 12, scale: 0.9, opacity: 0.9 }
              };

              gsap.fromTo(element, { x: 0, y: 0, opacity: 1, scale: 1, rotation: obj.rotation }, { ...mobileConfig, ...mobileAnimations[obj.id], duration: 1 });
            });
            return () => {};
          }
        });
      }, heroRef.current);
    };

    init();

    return () => {
      try { if (ctx && typeof ctx.revert === 'function') ctx.revert(); } catch (e) {}
      try { if (mm && typeof mm.revert === 'function') mm.revert(); } catch (e) {}
      visibleElementCache.clear();
    };
  }, []); // objects is memoized with empty deps, so it never changes

  return (
    <section
      ref={heroRef}
      className="relative  sm:min-h-screen min-h-[85vh] flex items-center justify-center py-16 sm:pt-10 overflow-hidden bg-gradient-to-br from-red-50 via-orange-50 to-pink-50"
    >
      {/* Floating Objects */}
      {objects.map((obj) => (
        <FloatingObject
          key={obj.id}
          id={obj.id}
          src={obj.src}
          position={obj.position}
          size={obj.size}
          delay={obj.delay}
          rotation={obj.rotation}
        />
      ))}

      {/* Center Content */}
      <HeroContent />
    </section>
  );
}

export default HeroSection;