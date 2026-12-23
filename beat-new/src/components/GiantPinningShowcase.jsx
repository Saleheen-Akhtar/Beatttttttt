import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { GIANT_CHAPTERS } from '../data/content';

/**
 * Sweet-Tape-inspired "giant-pinning" section:
 * Opens on vivid gold paper with a centered dark badge ("WHY WE PLAY"),
 * then pins full-viewport while colossal condensed phrases ("TO GROOVE",
 * "TO IGNITE", "TO UNITE") sweep smoothly across alongside taped photos
 * and handwritten annotations.
 */
export function GiantPinningShowcase() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.35 });
  const x = useTransform(smooth, [0, 1], ['0%', '-66.666%']);
  const progressBar = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <section
      className="relative w-full paper-surface"
      style={{ backgroundColor: '#FFD400', color: '#14110E' }}
    >
      {/* Manifesto Intro */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-20 pb-14 text-center relative z-10">
        <span
          className="perf-tag mb-6"
          style={{
            backgroundColor: '#14110E',
            color: '#FFD400',
            transform: 'rotate(-2deg)',
          }}
        >
          WHY WE PLAY
        </span>
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="font-poster text-[#14110E] m-0"
          style={{ fontSize: 'clamp(2.8rem, 7.5vw, 6.8rem)', lineHeight: 0.86 }}
        >
          WE&apos;RE HERE FOR THE <br />
          <span className="inline-block px-3 py-1 bg-[#14110E] text-[#FFD400] rotate-[-1.5deg] mt-2">
            LOUD MOMENTS.
          </span>
        </motion.h2>
      </div>

      {/* Pinned Giant Horizontal Scroll Stage (desktop lg+) */}
      <div ref={trackRef} className="relative h-[280vh] hidden lg:block">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
          <motion.div
            style={{ x, willChange: 'transform' }}
            className="flex w-[300vw] items-center"
          >
            {GIANT_CHAPTERS.map((ch, idx) => (
              <div
                key={ch.word}
                className="relative w-screen h-[76vh] flex items-center justify-center px-16 shrink-0"
              >
                {/* Colossal background poster phrase */}
                <h3
                  className="font-poster whitespace-nowrap select-none pointer-events-none"
                  style={{
                    fontSize: 'clamp(12rem, 23vw, 25rem)',
                    lineHeight: 0.78,
                    color: '#14110E',
                  }}
                >
                  {ch.word}
                </h3>

                {/* Taped Squircle Photo A */}
                <motion.div
                  initial={{ rotate: idx % 2 === 0 ? -7 : 6 }}
                  whileHover={{ rotate: 0, scale: 1.05 }}
                  className="absolute left-[10vw] top-[8vh] w-56 xl:w-64 aspect-[4/5] z-20"
                >
                  <span
                    aria-hidden="true"
                    className="tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 z-30"
                    style={{ backgroundColor: ch.accent }}
                  />
                  <div className="w-full h-full rounded-[32px] overflow-hidden border-[4px] border-[#14110E] shadow-2xl bg-[#14110E]">
                    <img src={ch.imgA} alt="" className="w-full h-full object-cover" />
                  </div>
                </motion.div>

                {/* Taped Squircle Photo B */}
                <motion.div
                  initial={{ rotate: idx % 2 === 0 ? 5 : -5 }}
                  whileHover={{ rotate: 0, scale: 1.05 }}
                  className="absolute right-[10vw] bottom-[6vh] w-52 xl:w-60 aspect-square z-20"
                >
                  <span
                    aria-hidden="true"
                    className="tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 z-30 rotate-3"
                    style={{ backgroundColor: '#F4F1EA' }}
                  />
                  <div className="w-full h-full rounded-[30px] overflow-hidden border-[4px] border-[#14110E] shadow-2xl bg-[#14110E]">
                    <img src={ch.imgB} alt="" className="w-full h-full object-cover" />
                  </div>
                </motion.div>

                {/* Handwritten Note + Circled Numeral */}
                <div
                  className="absolute bottom-[10vh] left-[16vw] z-30 flex items-center gap-4 px-5 py-3 rounded-2xl shadow-lg rotate-[-2deg]"
                  style={{ backgroundColor: '#FDFBE8', border: '2px solid #14110E' }}
                >
                  <span
                    className="w-10 h-10 rounded-full flex items-center justify-center font-poster text-lg border-2 border-[#14110E]"
                    style={{ backgroundColor: ch.accent, color: '#FFFFFF' }}
                  >
                    {ch.badge}
                  </span>
                  <p className="font-hand text-xl xl:text-2xl text-[#14110E] m-0 max-w-xs leading-tight">
                    {ch.note}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Bottom scroll progress bar */}
          <div className="max-w-lg mx-auto w-full px-8 mt-4">
            <div className="h-2 rounded-full bg-[#14110E]/15 overflow-hidden">
              <motion.div
                style={{ scaleX: progressBar, transformOrigin: 'left' }}
                className="h-full bg-[#14110E]"
              />
            </div>
            <p className="text-center font-body text-[0.7rem] font-extrabold uppercase tracking-[0.2em] mt-2 opacity-70">
              Scroll to ride the rhythm →
            </p>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Stacked Version */}
      <div className="lg:hidden px-5 sm:px-8 pb-16 flex flex-col gap-12 relative z-10">
        {GIANT_CHAPTERS.map((ch, idx) => (
          <motion.div
            key={ch.word}
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center"
          >
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center font-poster text-base border-2 border-[#14110E] mb-2"
              style={{ backgroundColor: ch.accent, color: '#FFFFFF' }}
            >
              {ch.badge}
            </span>
            <h3 className="font-poster text-6xl sm:text-7xl leading-none text-[#14110E] mb-4">
              {ch.word}
            </h3>
            <div className="relative w-full max-w-sm aspect-[4/3] mb-4">
              <span
                aria-hidden="true"
                className="tape-strip absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 z-20"
                style={{ backgroundColor: ch.accent }}
              />
              <div
                className="w-full h-full rounded-[26px] overflow-hidden border-[3px] border-[#14110E] shadow-xl"
                style={{ transform: `rotate(${idx % 2 === 0 ? -2 : 2}deg)` }}
              >
                <img src={ch.imgA} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <p className="font-hand text-xl text-[#14110E] max-w-xs">{ch.note}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
