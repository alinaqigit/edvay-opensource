import { useEffect, useRef, useLayoutEffect } from 'react';
// import  gsap  from 'gsap';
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
  // LEFT SIDE OBJECTS
  { 
    id: 1, 
    src: robot, 
    position: 'top-[12%] left-[22%]', 
    size: 'w-28 h-28 sm:w-56 sm:h-56',  // smaller on mobile, larger on sm+
    rotation: 0,
    side: 'left',
    delay: 1
  },
  { 
    id: 2, 
    src: brain, 
    position: 'bottom-12 left-[25%]', 
    size: 'w-24 h-24 sm:w-40 sm:h-40',  // smaller on mobile
    rotation: 0,
    side: 'left',
    delay: 2
  },
  
  // RIGHT SIDE OBJECTS
  { 
    id: 3, 
    src: pencilImg, 
    position: 'top-32 right-[22%]', 
    size: 'w-28 h-28 sm:w-56 sm:h-56',  // smaller on mobile
    rotation: 20,  // Adjusted to a subtle tilt
    side: 'right',
    delay: 3
  },
  { 
    id: 4, 
    src: openbook, 
    position: 'bottom-10 right-[30%]', 
    size: 'w-52 h-52',
    rotation: 0,

    side: 'right',
    delay: 4
  },
  

  { 
    id: 5, 
    src: bookImg, 
    position: 'top-[72%] right-[42%]', 
    size: 'w-40 h-40',
    rotation: 0,
    side: 'center',
    delay: 6
  },
];

  useLayoutEffect(() => {
    // If we're on a small screen, skip GSAP animations for performance and because
    // illustrations are hidden via CSS (we don't need to animate them).
    const isSmall = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 639px)').matches;
    if (isSmall) return;

    // Store reference to hero triggers to avoid killing them from other components
    const heroTriggers = [];
    
    // Kill only existing hero ScrollTriggers (if any from previous renders)
    ScrollTrigger.getAll().forEach(trigger => {
      if (trigger.trigger === heroRef.current) {
        trigger.kill();
      }
    });

  const ctx = gsap.context(() => {
      objects.forEach((obj) => {
        const element = document.querySelector(`#object-${obj.id}`);
        
        if (!element) {
          console.warn(`Element #object-${obj.id} not found`);
          return;
        }

        // FIRST: Add continuous floating animation (always running)
        gsap.to(element, {
          y: "+=20",
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: obj.delay * 0.1
        });

        // SECOND: Add scroll-triggered animation on top
        // Common animation settings
        const commonConfig = {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top 30%",     // Start animation later
            end: "bottom 70%",    // End animation earlier
            scrub: 2,            // Much slower scrubbing
            toggleActions: "play reverse play reverse",
            markers: false,
            snap: {
              snapTo: "labels",   // Snap to animation labels
              duration: 0.3,      // Snap duration
              delay: 0.1,        // Slight delay before snapping
              ease: "power1.inOut"
            }
          },
          ease: "power2.inOut"   // Smoother easing
        };

        // Create unique animations for each object
        const animations = {
          1: { // Robot
            x: "-30vw",
            y: "5vh",
            rotation: -15,
            scale: 0.85,
            opacity: 1
          },
          2: { // Brain
            x: "-25vw",
            y: "-10vh",
            rotation: 15,
            scale: 0.9,
            opacity: 1
          },
          3: { // Pencil
            x: "35vw",
            y: "-8vh",
            rotation: obj.rotation + 25,
            scale: 0.95,
            opacity: 1
          },
          4: { // Open book
            x: "28vw",
            y: "12vh",
            rotation: -10,
            scale: 0.8,
            opacity: 1
          },
          5: { // Book stack (center)
            y: "15vh",
            x: "-5vw",
            rotation: 15,
            scale: 0.9,
            opacity: 1
          }
        };

        // Apply the specific animation for this object
        gsap.fromTo(element,
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            rotation: obj.rotation
          },
          {
            ...commonConfig,
            ...animations[obj.id],
            duration: 1.5
          }
        );
      });
    });

    return () => {
      ctx.revert(); // This will clean up all animations created in this context
    };
  }, []); // Empty dependency array - runs once on mount

  return (
    <section 
      ref={heroRef}
      // On small screens add a bit more top padding so content isn't too cramped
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