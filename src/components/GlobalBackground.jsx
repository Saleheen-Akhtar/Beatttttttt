import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const GlobalBackground = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const r1 = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const y1 = useTransform(scrollYProgress, [0, 1], ['0vh', '40vh']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0vh', '-35vh']);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -2,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Subtle concentric drumhead ring drifting with scroll */}
      <motion.div
        style={{
          y: prefersReducedMotion ? 0 : y1,
          rotate: prefersReducedMotion ? 0 : r1,
          position: 'absolute',
          top: '12%',
          right: '-14%',
          opacity: 0.045,
          willChange: 'transform',
        }}
      >
        <svg viewBox="0 0 240 240" width="46vw" height="46vw" xmlns="http://www.w3.org/2000/svg">
          <circle cx="120" cy="120" r="108" fill="none" stroke="var(--text-dark)" strokeWidth="1.5" strokeDasharray="8 14" />
          <circle cx="120" cy="120" r="82" fill="none" stroke="var(--gold)" strokeWidth="1" strokeDasharray="4 10" />
          <circle cx="120" cy="120" r="54" fill="none" stroke="var(--text-dark)" strokeWidth="1" opacity="0.5" />
        </svg>
      </motion.div>

      {/* Subtle acoustic pulse baseline */}
      <motion.div
        style={{
          y: prefersReducedMotion ? 0 : y2,
          position: 'absolute',
          bottom: '-10%',
          left: '-8%',
          opacity: 0.032,
          willChange: 'transform',
        }}
      >
        <svg viewBox="0 0 400 200" width="52vw" height="26vw" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,100 L60,100 L80,45 L105,155 L130,30 L155,165 L180,70 L200,130 L220,100 L400,100"
            fill="none"
            stroke="var(--text-dark)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
};

export default GlobalBackground;
