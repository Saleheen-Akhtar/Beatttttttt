import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SHOW_WORLDS } from '../data/content';
import { playClickTick } from '../utils/rhythmAudio';

/**
 * Sweet-Tape-inspired interactive Stage Slider ("SPIN IT!").
 * Selecting any mini drum disc along the dotted right orbit spins the
 * central medallion, swaps the taped photo snapshots, and smoothly
 * crossfades the ENTIRE section palette across 6 Beat Gurus Show Worlds.
 */
export function StageSlider({ navigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [spinDeg, setSpinDeg] = useState(0);
  const active = SHOW_WORLDS[activeIndex];
  const { theme } = active;

  const selectWorld = (idx) => {
    if (idx === activeIndex) return;
    playClickTick();
    setSpinDeg((d) => d + 120);
    setActiveIndex(idx);
  };

  const prev = () => selectWorld((activeIndex - 1 + SHOW_WORLDS.length) % SHOW_WORLDS.length);
  const next = () => selectWorld((activeIndex + 1) % SHOW_WORLDS.length);

  return (
    <section
      id="shows-stage"
      className="relative w-full overflow-hidden paper-surface transition-colors duration-700 ease-out"
      style={{
        backgroundColor: theme.bg,
        color: theme.ink,
        paddingTop: 'clamp(72px, 10vw, 130px)',
        paddingBottom: 'clamp(80px, 11vw, 140px)',
      }}
    >
      {/* Top curved bite from espresso dark collage above */}
      <div aria-hidden="true" className="absolute inset-x-0 -top-1 pointer-events-none leading-none z-[3]">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-10 sm:h-16 md:h-20 block">
          <path d="M0,0 L1440,0 L1440,18 C1110,104 330,104 0,18 Z" fill="#14110E" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-6">
        {/* Top-Center Kicker Pill */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <motion.span
            key={active.id}
            initial={{ y: -12, opacity: 0, rotate: -5 }}
            animate={{ y: 0, opacity: 1, rotate: -2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="perf-tag"
            style={{ backgroundColor: theme.chipBg, color: theme.chipInk }}
          >
            {active.kicker}
          </motion.span>
        </div>

        {/* Main 3-Column Stage Composition */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 min-h-[520px] sm:min-h-[600px]">
          {/* LEFT RAIL: 3 Stacked Rotated Perforated Pills + Punchy Tagline */}
          <div className="lg:col-span-3 flex flex-col items-start gap-3 z-20 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={`left-${active.id}`}
                initial={{ x: -24, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="flex flex-wrap lg:flex-col items-start gap-2.5"
              >
                {active.chips.map((chip, i) => (
                  <span
                    key={chip}
                    className="perf-tag"
                    style={{
                      backgroundColor: theme.chipBg,
                      color: theme.chipInk,
                      transform: `rotate(${i === 0 ? -2.2 : i === 1 ? 1.4 : -1.2}deg)`,
                    }}
                  >
                    {chip}
                  </span>
                ))}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${active.id}`}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="mt-4 max-w-xs"
              >
                <p className="font-poster text-2xl sm:text-3xl tracking-tight mb-1.5" style={{ color: theme.ink }}>
                  {active.name}
                </p>
                <p className="font-body text-sm sm:text-[0.95rem] font-medium leading-snug opacity-90">
                  {active.tagline}
                </p>
                <p className="font-body text-xs font-extrabold uppercase tracking-[0.14em] mt-3 opacity-75">
                  {active.duration} • {active.lineup}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CENTERPIECE: Giant Background Words + Rotating Medallion + Taped Side Cards + EXPLORE Sticker */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[480px] order-1 lg:order-2">
            {/* Giant 2-line poster typography BEHIND centerpiece */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`bgword-${active.id}`}
                initial={{ scale: 0.88, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 1.06, opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
                className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none select-none z-0"
              >
                <span
                  className="font-poster block"
                  style={{
                    fontSize: 'clamp(4.2rem, 11vw, 9.8rem)',
                    lineHeight: 0.78,
                    color: theme.accent,
                    opacity: theme.bg === '#FFD000' ? 0.14 : 0.92,
                  }}
                >
                  {active.archetypeTop}
                </span>
                <span
                  className="font-poster block"
                  style={{
                    fontSize: 'clamp(4.6rem, 12.6vw, 11.4rem)',
                    lineHeight: 0.78,
                    color: theme.accent,
                    opacity: theme.bg === '#FFD000' ? 0.18 : 0.92,
                  }}
                >
                  {active.archetypeBottom}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Left Taped Squircle Snapshot */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`sa-${active.id}`}
                initial={{ x: -30, rotate: -14, opacity: 0 }}
                animate={{ x: 0, rotate: -7, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="hidden sm:block absolute left-0 md:-left-4 top-6 w-32 md:w-40 aspect-square rounded-[26px] overflow-visible z-10"
              >
                <span
                  aria-hidden="true"
                  className="tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 z-20 rotate-[-4deg]"
                  style={{ background: theme.tape }}
                />
                <div className="w-full h-full rounded-[26px] overflow-hidden border-[3px] border-[#14110E] shadow-2xl">
                  <img src={active.sideA} alt="" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Right Taped Squircle Snapshot */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`sb-${active.id}`}
                initial={{ x: 30, rotate: 14, opacity: 0 }}
                animate={{ x: 0, rotate: 7, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="hidden sm:block absolute right-0 md:-right-4 bottom-8 w-28 md:w-36 aspect-square rounded-[24px] overflow-visible z-10"
              >
                <span
                  aria-hidden="true"
                  className="tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 z-20 rotate-[6deg]"
                  style={{ background: theme.tape }}
                />
                <div className="w-full h-full rounded-[24px] overflow-hidden border-[3px] border-[#14110E] shadow-2xl">
                  <img src={active.sideB} alt="" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Center Rotating Drum / Vinyl Medallion */}
            <motion.div
              animate={{ rotate: spinDeg }}
              transition={{ type: 'spring', stiffness: 90, damping: 18 }}
              className="relative z-20 w-[230px] h-[230px] sm:w-[290px] sm:h-[290px] md:w-[320px] md:h-[320px] rounded-full p-3 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.55)] cursor-pointer"
              style={{
                backgroundColor: '#14110E',
                border: `4px solid ${theme.accent}`,
              }}
              onClick={next}
              title="Click to spin to next show"
            >
              {/* Concentric drum-skin ring */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/25">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`hero-${active.id}`}
                    src={active.heroImg}
                    alt={active.name}
                    initial={{ scale: 1.15, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.42 }}
                    className="w-full h-full object-cover"
                    style={{ transform: `rotate(${-spinDeg}deg)` }}
                  />
                </AnimatePresence>
                {/* Center vinyl / tuning hole accent */}
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center font-poster text-xs tracking-wider shadow-lg"
                  style={{
                    backgroundColor: theme.chipBg,
                    color: theme.chipInk,
                    border: '2px solid #FFFFFF',
                    transform: `translate(-50%, -50%) rotate(${-spinDeg}deg)`,
                  }}
                >
                  {active.code}
                </span>
              </div>
            </motion.div>

            {/* Floating Circular Dotted EXPLORE Sticker CTA */}
            <div className="absolute -bottom-3 sm:bottom-2 right-4 sm:right-12 lg:right-2 z-30">
              <button
                type="button"
                onClick={() => {
                  playClickTick();
                  navigate(`/shows/${active.slug}`);
                }}
                className="explore-sticker"
                aria-label={`Explore ${active.name}`}
              >
                <span>EXPLORE</span>
                <span className="arrow-disc">
                  <ArrowUpRight size={15} strokeWidth={2.8} />
                </span>
              </button>
            </div>
          </div>

          {/* RIGHT RAIL: Dotted Orbital "SPIN IT!" Switcher (Desktop) */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end justify-center order-3 z-20">
            <span className="font-hand text-xl sm:text-2xl mb-3 lg:mr-6 rotate-[-4deg]" style={{ color: theme.ink }}>
              spin it! ⤵
            </span>

            {/* Desktop dotted orbit grid */}
            <div
              className="hidden lg:grid grid-cols-2 gap-4 p-5 rounded-full relative"
              style={{
                border: `2.5px dotted ${theme.ink}`,
                backgroundColor: 'rgba(255,255,255,0.12)',
              }}
            >
              {SHOW_WORLDS.map((w, i) => {
                const isSel = i === activeIndex;
                return (
                  <motion.button
                    key={w.id}
                    type="button"
                    onClick={() => selectWorld(i)}
                    whileHover={{ scale: 1.14, rotate: isSel ? 0 : 8 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label={`Select ${w.name}`}
                    aria-current={isSel ? 'true' : undefined}
                    className="relative w-16 h-16 rounded-full p-1 cursor-pointer transition-all"
                    style={{
                      backgroundColor: w.theme.bg,
                      border: `3px solid ${isSel ? '#FFFFFF' : '#14110E'}`,
                      boxShadow: isSel ? '0 0 0 3px #14110E, 0 12px 24px -8px rgba(0,0,0,0.45)' : '0 6px 14px -6px rgba(0,0,0,0.3)',
                    }}
                  >
                    <img
                      src={w.heroImg}
                      alt=""
                      className="w-full h-full rounded-full object-cover"
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Prev / Next controls */}
            <div className="flex lg:hidden items-center gap-4 mt-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous show"
                className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-[#14110E] bg-[#F4F1EA] text-[#14110E] shadow-[4px_4px_0_#14110E] cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="font-poster text-xl tracking-wider">
                {String(activeIndex + 1).padStart(2, '0')} / {String(SHOW_WORLDS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next show"
                className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-[#14110E] bg-[#F4F1EA] text-[#14110E] shadow-[4px_4px_0_#14110E] cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom curved bite into Gold Manifesto below */}
      <div aria-hidden="true" className="absolute inset-x-0 -bottom-1 pointer-events-none leading-none z-[3]">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-10 sm:h-16 md:h-20 block">
          <path d="M0,100 L0,46 C350,0 1080,12 1440,68 L1440,100 Z" fill="#FFD400" />
        </svg>
      </div>
    </section>
  );
}
