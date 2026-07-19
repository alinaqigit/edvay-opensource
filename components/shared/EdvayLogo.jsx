'use client';

/**
 * EdvayLogo – Static version of the Edvay Rocket Logo (ANI-9)
 * 
 * This is the exact same SVG artwork from the animated Ani9.jsx,
 * with all motion / animation stripped out so it renders as a
 * clean, static brand mark suitable for the navbar header.
 *
 * The Rocket "A" sits at its resting tilt of -14°.
 * Colors are the exact #63bc1b brand green from the reference.
 */

const BRAND_GREEN = '#63bc1b';

export default function EdvayLogo({ height = 84, color = BRAND_GREEN }) {
  // The original viewBox was "0 0 580 220", keeping aspect ratio
  return (
    <svg
      viewBox="0 0 480 220"
      height={height}
      style={{
        display: 'block',
        overflow: 'visible',
        filter: 'drop-shadow(0 2px 4px rgba(99, 188, 27, 0.15))',
      }}
    >
      {/* ── Rocket "A" (resting at -14° tilt, centred at x=360) ── */}
      <g
        transform="rotate(-14, 360, 100)"
      >
        {/* Thruster exhaust trapezoid blocks */}
        <g fill={color}>
          {/* Left block */}
          <path d="M 333 144 L 343 144 L 340 162 L 329 162 Z" />
          {/* Centre block (slightly taller) */}
          <path d="M 353 144 L 367 144 L 365 166 L 355 166 Z" />
          {/* Right block */}
          <path d="M 377 144 L 387 144 L 391 162 L 380 162 Z" />
        </g>

        {/* Rocket body – the letter "A" silhouette */}
        <path
          d="M 360 56
             C 343 70, 333 94, 329 138
             C 339 138, 349 138, 360 124
             C 371 138, 381 138, 391 138
             C 387 94, 377 70, 360 56 Z"
          fill={color}
        />

        {/* Porthole window */}
        <circle cx="360" cy="94" r="11" fill="#ffffff" />
      </g>

      {/* ── Static letters E D V Y ── */}
      <text
        x="150"
        y="142"
        textAnchor="middle"
        style={{
          fontFamily: "var(--font-fredoka), var(--font-nunito), 'Fredoka', 'Nunito', system-ui, -apple-system, sans-serif",
          fontSize: '96px',
          fontWeight: 700,
          fill: color,
        }}
      >
        E
      </text>

      <text
        x="220"
        y="142"
        textAnchor="middle"
        style={{
          fontFamily: "var(--font-fredoka), var(--font-nunito), 'Fredoka', 'Nunito', system-ui, -apple-system, sans-serif",
          fontSize: '96px',
          fontWeight: 700,
          fill: color,
        }}
      >
        D
      </text>

      <text
        x="290"
        y="142"
        textAnchor="middle"
        style={{
          fontFamily: "var(--font-fredoka), var(--font-nunito), 'Fredoka', 'Nunito', system-ui, -apple-system, sans-serif",
          fontSize: '96px',
          fontWeight: 700,
          fill: color,
        }}
      >
        V
      </text>

      <text
        x="430"
        y="142"
        textAnchor="middle"
        style={{
          fontFamily: "var(--font-fredoka), var(--font-nunito), 'Fredoka', 'Nunito', system-ui, -apple-system, sans-serif",
          fontSize: '96px',
          fontWeight: 700,
          fill: color,
        }}
      >
        Y
      </text>
    </svg>
  );
}
