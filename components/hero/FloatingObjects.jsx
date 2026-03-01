import { memo } from 'react';

const FloatingObject = memo(function FloatingObject({ id, src, position, size, delay, rotation = 0 }) {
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

  const commonClass = `absolute will-change-transform drop-shadow-[0_16px_16px_rgba(255,150,0,0.3)]`;

  if (typeof window !== 'undefined' && window.innerWidth < 640) {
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
});

export default FloatingObject;
