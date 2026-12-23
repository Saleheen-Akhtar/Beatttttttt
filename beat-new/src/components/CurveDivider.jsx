import React from 'react';

/**
 * Asymmetric sweeping horizon curve matching sweet-tape.com's section dividers.
 * Eliminates flat horizontal borders between colored paper bands.
 */
export function CurveDivider({ fill = '#14110E', flip = false, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
      style={{
        marginTop: flip ? '-1px' : '-1px',
        marginBottom: '-1px',
        zIndex: 4,
      }}
    >
      <svg
        viewBox="0 0 1440 128"
        preserveAspectRatio="none"
        className="block w-full"
        style={{
          height: 'clamp(42px, 7.5vw, 112px)',
          transform: flip ? 'scaleY(-1)' : 'none',
        }}
      >
        <path
          d="M0,128 L0,28 C280,122 590,124 890,70 C1140,24 1320,8 1440,34 L1440,128 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/**
 * Inverted concave bite curve for bottom arcs (e.g., Hero gold paper over espresso stage).
 */
export function ArcBiteBottom({ topColor = '#FFD400', bottomColor = '#14110E' }) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none pointer-events-none select-none"
      style={{ backgroundColor: bottomColor, marginTop: '-1px', zIndex: 3 }}
    >
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="block w-full"
        style={{ height: 'clamp(50px, 8.5vw, 130px)' }}
      >
        <path
          d="M0,0 L1440,0 L1440,26 C1150,140 310,146 0,20 Z"
          fill={topColor}
        />
      </svg>
    </div>
  );
}
