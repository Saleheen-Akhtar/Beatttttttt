import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RAINBOW_WIPES } from '../data/content';

/**
 * Initial Preloader — vivid saffron gold sheet with centered jagged
 * "BEAT GURUS TM" stage-tape sticker and light sheen sweep.
 */
export function SitePreloader({ onDone }) {
  const [phase, setPhase] = useState('hold'); // 'hold' -> 'exit' -> 'gone'

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('exit'), 950);
    const t2 = window.setTimeout(() => {
      setPhase('gone');
      onDone?.();
    }, 1750);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {phase !== 'gone' && (
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: phase === 'exit' ? '-105%' : 0 }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center paper-surface"
          style={{ backgroundColor: '#FFD400' }}
        >
          {/* Jagged dark-espresso tape sticker logo */}
          <motion.div
            initial={{ scale: 0.85, rotate: -6, opacity: 0 }}
            animate={{ scale: 1, rotate: -2.5, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden px-10 py-6 sm:px-14 sm:py-8 shadow-2xl"
            style={{
              backgroundColor: '#14110E',
              color: '#FFD400',
              clipPath:
                'polygon(2% 4%, 98% 0%, 100% 92%, 96% 100%, 3% 96%, 0% 88%)',
            }}
          >
            <div className="preloader-sheen" aria-hidden="true" />
            <div className="relative z-10 flex items-start gap-2">
              <span className="font-poster text-5xl sm:text-7xl md:text-8xl tracking-tight leading-none">
                BEAT GURUS
              </span>
              <span className="font-body text-xs sm:text-sm font-extrabold uppercase tracking-wider mt-1 text-[#F4F1EA]">
                TM
              </span>
            </div>
            <p className="relative z-10 font-body text-[0.7rem] sm:text-xs font-bold uppercase tracking-[0.26em] text-[#F4F1EA]/75 mt-2 text-center">
              Pure Acoustic Percussion • Est. 1999
            </p>
          </motion.div>

          {/* Curved bottom arc on exiting preloader sheet */}
          <div className="absolute inset-x-0 -bottom-16 h-20 pointer-events-none">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full">
              <path d="M0,0 L1440,0 L1440,28 C1080,120 360,120 0,28 Z" fill="#FFD400" />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Full-screen layered rainbow curved wipe transition between routes.
 */
export function RouteWipe({ isWiping }) {
  return (
    <AnimatePresence>
      {isWiping && (
        <div className="fixed inset-0 z-[9500] pointer-events-none overflow-hidden">
          {RAINBOW_WIPES.map((color, i) => (
            <motion.div
              key={color}
              initial={{ y: '110%' }}
              animate={{ y: ['110%', '0%', '-110%'] }}
              transition={{
                duration: 0.78,
                delay: i * 0.045,
                ease: [0.76, 0, 0.24, 1],
                times: [0, 0.45, 1],
              }}
              className="absolute inset-x-0 -inset-y-12"
              style={{ backgroundColor: color, zIndex: i }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
