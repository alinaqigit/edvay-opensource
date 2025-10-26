function FloatingObject({ id, src, position, size, delay, rotation = 0 }) {
  // Desktop: existing absolute placement (hidden on small screens)
  const desktopClass = `hidden sm:block absolute ${position} ${size} will-change-transform drop-shadow-[0_16px_16px_rgba(255,150,0,0.3)]`;

  // Mobile-specific positions & sizes (only shown on small screens)
  // These are conservative placements around the centered heading/subheading
  let mobilePosition = '';
  let mobileSize = '';

  switch (id) {
    case 1: // robot -> left side of heading
      mobilePosition = 'top-8 left-4';
      mobileSize = 'w-24 h-24';
      break;
    case 2: // brain -> below subheading (right)
      mobilePosition =  'top-48 right-8';
      mobileSize = 'w-20 h-20';
      break;
    case 3: // pencil -> right side of heading 
      mobilePosition = 'top-10 right-4';
      mobileSize = 'w-16 h-16';
      break;
    case 4: // openbook -> below subheading (left)
      mobilePosition = 'top-48 left-8';
      mobileSize = 'w-24 h-20';
      break;
    case 5: // bookImg -> show on small screens as well (center-right lower area)
          mobilePosition = '';
          mobileSize = '';
      break;
    default:
      mobilePosition = 'top-10 right-4';
      mobileSize = 'w-16 h-16';
  }

  const mobileClass = mobilePosition
    ? `block sm:hidden absolute ${mobilePosition} ${mobileSize} will-change-transform drop-shadow-[0_16px_16px_rgba(255,150,0,0.3)]`
    : 'hidden';

  return (
    <>
      {/* Desktop placement (unchanged) */}
      <div
        id={`object-${id}`}
        className={desktopClass}
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <img
          src={src}
          alt="Illustration"
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Mobile placement: only render if we have mobilePosition and not id 5 (bookImg) */}
      {mobilePosition && (
        <div
          id={`object-${id}`}
          className={mobileClass}
          style={{ transform: `rotate(${rotation}deg)` }}
          aria-hidden
        >
          <img
            src={src}
            alt=""
            loading="lazy"
            className="w-full h-full object-contain"
          />
        </div>
      )}
    </>
  );
}

export default FloatingObject;