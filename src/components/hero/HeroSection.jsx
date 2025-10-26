import { useRef, useLayoutEffect } from 'react';
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroContent from './HeroContent';
import FloatingObject from './FloatingObjects';

// Import your illustrations
import robot from '../../assets/Illustrations/robo.png';
import brain from '../../assets/Illustrations/brain2.png';
import pencilImg from '../../assets/Illustrations/tl.png';
import openbook from '../../assets/Illustrations/open-book.png';
import bookImg from '../../assets/Illustrations/books.png';

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

function HeroSection() {
  const heroRef = useRef(null);

  // Define object positions and properties
  const objects = [
    { id: 1, src: robot, position: 'top-[12%] left-[22%]', size: 'w-28 h-28 sm:w-56 sm:h-56', rotation: 0, side: 'left', delay: 1 },
    { id: 2, src: brain, position: 'bottom-12 left-[25%]', size: 'w-24 h-24 sm:w-40 sm:h-40', rotation: 0, side: 'left', delay: 2 },
    { id: 3, src: pencilImg, position: 'top-32 right-[22%]', size: 'w-28 h-28 sm:w-56 sm:h-56', rotation: 20, side: 'right', delay: 3 },
    { id: 4, src: openbook, position: 'bottom-10 right-[30%]', size: 'w-52 h-52', rotation: 0, side: 'right', delay: 4 },
    { id: 5, src: bookImg, position: 'top-[72%] right-[42%]', size: 'w-40 h-40', rotation: 0, side: 'center', delay: 6 }
  ];

  useLayoutEffect(() => {
    console.log('[GSAP DEBUG] HeroSection useLayoutEffect running. heroRef.current =', heroRef.current);
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let mm;
    let ctx;

    const getVisibleObject = (id) => {
      const els = document.querySelectorAll(`[id="object-${id}"]`);
      if (!els || els.length === 0) return null;
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (el.offsetParent !== null) return el;
        const style = window.getComputedStyle(el);
        if (style && style.display !== 'none' && style.visibility !== 'hidden') return el;
      }
      return els[0];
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
            console.log('[GSAP DEBUG] prefers-reduced-motion enabled; creating minimal floating animations');
            objects.forEach((obj) => {
              const el = getVisibleObject(obj.id);
              if (!el) return;
              gsap.to(el, { y: '+=6', duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: obj.delay * 0.05 });
            });
            try { console.log('[GSAP DEBUG] ScrollTrigger instances after reduced-motion branch:', ScrollTrigger.getAll().length); } catch (e) {}
            return () => {};
          }

          if (isDesktop) {
            console.log('[GSAP DEBUG] entering desktop GSAP branch');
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

              const tween = gsap.fromTo(element, { x: 0, y: 0, opacity: 1, scale: 1, rotation: obj.rotation }, { ...commonConfig, ...animations[obj.id], duration: 1.5 });
              try { console.log('[GSAP DEBUG] desktop tween for object', obj.id, 'created. scrollTrigger->', !!tween.scrollTrigger, 'registeredTriggers:', ScrollTrigger.getAll().length); } catch (e) {}
            });
            return () => {};
          }

          if (isMobile) {
            console.log('[GSAP DEBUG] entering mobile GSAP branch');
            objects.forEach((obj) => {
              const element = getVisibleObject(obj.id);
              if (!element) return;

              gsap.to(element, { y: '+=8', duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: obj.delay * 0.08 });

              // Use the same directions and magnitudes as desktop so mobile
              // scroll gives the same 'parting' feel. Be aware this may be
              // heavier on low-end devices; we kept transforms only.
              // Use viewport-relative end so the animation has room to play
              // even when the hero section is short on mobile.
              const mobileConfig = {
                scrollTrigger: {
                  trigger: heroRef.current,
                  // start when hero top hits viewport top
                  start: 'top top',
                  // play over ~70% of viewport height so scroll causes progress
                  end: `+=${Math.round(window.innerHeight * 0.7)}`,
                  scrub: 2,
                  toggleActions: 'play reverse play reverse',
                  markers: false,
                  invalidateOnRefresh: true
                },
                ease: 'power2.out'
              };

              // On mobile, push each object toward the outer screen edge on its side
              // so they "part ways" more clearly. Left-side objects go further left,
              // right-side objects go further right, and the center-right book goes right.
              const mobileAnimations = {
                1: { x: '-40vw', y: '-2vh', rotation: -15, scale: 0.85, opacity: 1 },
                2: { x: '36vw', y: '20vh', rotation: 15, scale: 0.9, opacity: 1 },
                3: { x: '40vw', y: '-8vh', rotation: obj.rotation + 25, scale: 0.95, opacity: 1 },
                4: { x: '-36vw', y: '20vh', rotation: -10, scale: 0.8, opacity: 1 },
                5: { y: '15vh', x: '40vw', rotation: 15, scale: 0.9, opacity: 1 }
              };

              const tween = gsap.fromTo(element, { x: 0, y: 0, opacity: 1, scale: 1, rotation: obj.rotation }, { ...mobileConfig, ...mobileAnimations[obj.id], duration: 1 });
              try { console.log('[GSAP DEBUG] mobile tween for object', obj.id, 'created. scrollTrigger->', !!tween.scrollTrigger, 'registeredTriggers:', ScrollTrigger.getAll().length); } catch (e) {}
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
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative my-16 sm:my-0 sm:min-h-screen min-h-0 flex items-start sm:items-center justify-center pt-12 sm:pt-0 overflow-hidden bg-gradient-to-br from-red-50 via-orange-50 to-pink-50"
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