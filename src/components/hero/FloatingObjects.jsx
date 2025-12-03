import React, { useEffect, useState } from 'react';

function FloatingObject({ id, src, position, size, delay, rotation = 0 }) {
  // Track whether we should render the mobile or desktop instance to avoid
  // loading both images (browsers may still fetch images even when hidden).
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    // Attach listener in a compatible way across browsers
    if (typeof mq.addEventListener === 'function') mq.addEventListener('change', update);
    else mq.addListener(update);
    return () => {
      if (typeof mq.removeEventListener === 'function') mq.removeEventListener('change', update);
      else mq.removeListener(update);
    };
  }, []);

  // Mobile-specific positions & sizes (only shown on small screens)
  let mobilePosition = '';
  let mobileSize = '';

  switch (id) {
    case 1:
      mobilePosition = 'top-[16%] left-4';
      mobileSize = 'w-28 h-28';
      break;
    case 2:
      mobilePosition = 'bottom-28 right-8';
      mobileSize = 'w-24 h-24';
      break;
    case 3:
      mobilePosition = 'top-[20%] right-4';
      mobileSize = 'w-20 h-20';
      break;
    case 4:
      mobilePosition = 'bottom-28 left-8';
      mobileSize = 'w-28 h-24';
      break;
    case 5:
      mobilePosition = 'bottom-0 right-36';
      mobileSize = 'w-28 h-28';
      break;
    default:
      mobilePosition = 'top-10 right-4';
      mobileSize = 'w-16 h-16';
  }

  // Use the original drop-shadow filter to preserve the visual style requested.
  // We kept performance improvements (single-variant rendering + async decoding)
  // but restore the visual drop-shadow the design used before.
  const commonClass = `absolute will-change-transform drop-shadow-[0_16px_16px_rgba(255,150,0,0.3)]`;

  // Only render the variant that matches the current breakpoint. This prevents
  // the browser from fetching both desktop and mobile images (which causes
  // heavy network usage on first load).
  if (isMobile) {
    if (!mobilePosition) return null;
    return (
      <div
        id={`object-${id}`}
        className={`block sm:hidden ${mobilePosition} ${mobileSize} ${commonClass}`}
        style={{ transform: `rotate(${rotation}deg)` }}
        aria-hidden
      >
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="w-full h-full object-contain block"
        />
      </div>
    );
  }

  // Desktop variant
  return (
    <div
      id={`object-${id}`}
      className={`hidden sm:block ${position} ${size} ${commonClass}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <img
        src={src}
        alt="Illustration"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-contain block"
      />
    </div>
  );
}

export default FloatingObject;