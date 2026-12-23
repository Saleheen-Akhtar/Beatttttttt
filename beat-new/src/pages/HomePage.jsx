import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { COLLAGE_PHOTOS, PRESS_CLIPPINGS, INSTRUMENTS } from '../data/content';
import { ArcBiteBottom } from '../components/CurveDivider';
import { StageSlider } from '../components/StageSlider';
import { GiantPinningShowcase } from '../components/GiantPinningShowcase';
import { MakeItLoudCTA } from '../components/MakeItLoudCTA';

export function HomePage({ navigate }) {
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHero = useSpring(heroProgress, { stiffness: 110, damping: 26 });
  const drumRotate = useTransform(smoothHero, [0, 1], [0, 140]);
  const drumY = useTransform(smoothHero, [0, 1], [0, 56]);
  const heroTitleY = useTransform(smoothHero, [0, 1], [0, -34]);

  return (
    <main className="relative w-full overflow-x-clip">
      {/* ── SECTION 1: HERO (Gold crumpled paper + concave curve + rotating centerpiece) ── */}
      <section ref={heroRef} className="relative w-full" style={{ backgroundColor: '#14110E' }}>
        <div
          className="relative w-full paper-surface pt-28 sm:pt-36 pb-20 sm:pb-28 px-5 sm:px-8 flex flex-col items-center text-center"
          style={{ backgroundColor: '#FFD400', color: '#14110E' }}
        >
          <motion.div
            style={{ y: heroTitleY }}
            initial={{ y: 26, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Kicker with inline dark tape badge */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <span className="font-poster text-xl sm:text-3xl md:text-4xl tracking-tight">
                WE&apos;RE
              </span>
              <span
                className="inline-flex items-start gap-1 px-3 sm:px-4 py-1 sm:py-1.5 rotate-[-2.5deg] shadow-lg"
                style={{
                  backgroundColor: '#14110E',
                  color: '#FFD400',
                  clipPath: 'polygon(2% 6%, 98% 0%, 100% 92%, 96% 100%, 3% 96%, 0% 88%)',
                }}
              >
                <span className="font-poster text-xl sm:text-3xl md:text-4xl leading-none">
                  BEAT GURUS
                </span>
                <span className="font-body text-[0.55rem] font-extrabold text-[#F4F1EA]">TM</span>
              </span>
              <span className="font-poster text-xl sm:text-3xl md:text-4xl tracking-tight">
                HERE TO
              </span>
            </div>

            {/* Colossal Hero Display */}
            <h1
              className="font-poster text-[#14110E] m-0 select-none"
              style={{
                fontSize: 'clamp(4.4rem, 15.8vw, 15rem)',
                lineHeight: 0.79,
                letterSpacing: '-0.025em',
              }}
            >
              HIT THE PULSE
            </h1>

            <p className="font-body text-sm sm:text-base md:text-lg font-semibold max-w-xl mt-5 text-[#14110E]/85 leading-snug">
              25+ years. 5,000+ live shows. 21 acoustic instruments from four continents. Zero backing tracks.
            </p>
          </motion.div>

          {/* Giant Rotating Percussion Medallion straddling the curved horizon */}
          <motion.div
            style={{ y: drumY, rotate: drumRotate }}
            initial={{ scale: 0.78, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 -mb-36 sm:-mb-48 md:-mb-56 mt-8 sm:mt-10"
          >
            <div
              className="w-[210px] h-[210px] sm:w-[290px] sm:h-[290px] md:w-[340px] md:h-[340px] rounded-full p-3 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.65)]"
              style={{ backgroundColor: '#14110E', border: '5px solid #F4F1EA' }}
            >
              <div className="relative w-full h-full rounded-full overflow-hidden border-[3px] border-[#FFD400]">
                <img
                  src="/images/drum.webp"
                  alt="Beat Gurus acoustic djembe drum"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center font-poster text-center text-xs sm:text-sm leading-none p-2 shadow-xl"
                    style={{ backgroundColor: '#FFD400', color: '#14110E', border: '2.5px solid #14110E' }}
                  >
                    100% LIVE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sweeping concave arc cutting gold over deep espresso */}
        <ArcBiteBottom topColor="#FFD400" bottomColor="#14110E" />
      </section>

      {/* ── SECTION 2: DARK STAGE STORYTELLING COLLAGE + STICKY NOTE + CARDBOARD CUTOUT ── */}
      <section
        className="relative w-full paper-surface-dark pt-36 sm:pt-48 md:pt-56 pb-16 sm:pb-24 overflow-hidden"
        style={{ backgroundColor: '#14110E', color: '#F4F1EA' }}
      >
        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left: Taped Squircle Collage + Yellow Binder-Clipped Sticky Note */}
            <div className="lg:col-span-7 relative grid grid-cols-2 gap-5 sm:gap-7">
              {COLLAGE_PHOTOS.map((p, idx) => (
                <motion.div
                  key={p.caption}
                  initial={{ y: 30, opacity: 0, rotate: idx % 2 === 0 ? -5 : 4 }}
                  whileInView={{ y: 0, opacity: 1, rotate: parseFloat(p.rotate) }}
                  viewport={{ once: true, amount: 0.25 }}
                  whileHover={{ rotate: 0, scale: 1.04, zIndex: 30 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-5 z-20"
                    style={{ backgroundColor: p.tapeColor }}
                  />
                  <div className="rounded-[24px] sm:rounded-[32px] overflow-hidden border-[3px] border-[#F4F1EA]/90 bg-[#1E1813] shadow-2xl">
                    <div className="aspect-square overflow-hidden">
                      <img src={p.src} alt={p.caption} className="w-full h-full object-cover" />
                    </div>
                    <p className="font-hand text-sm sm:text-base text-[#14110E] bg-[#FDFBE8] px-3 py-2 text-center m-0">
                      {p.caption}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Floating Binder-Clipped Yellow Sticky Note */}
              <motion.div
                initial={{ rotate: 8, scale: 0.9, opacity: 0 }}
                whileInView={{ rotate: 3, scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-44 p-4 rounded-sm sticky-note-card"
              >
                {/* Silver binder clip graphic */}
                <span
                  aria-hidden="true"
                  className="block w-10 h-3 bg-[#2B2B2B] mx-auto -mt-6 mb-3 rounded-sm shadow-md"
                />
                <p className="font-hand text-lg leading-snug font-bold m-0">
                  Setlist rule #1:
                  <br />
                  Zero laptops.
                  <br />
                  Pure heartbeat.
                </p>
              </motion.div>
            </div>

            {/* Right: Torn Kraft Cardboard Cutout */}
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
              <motion.div
                initial={{ x: 40, rotate: 3, opacity: 0 }}
                whileInView={{ x: 0, rotate: -1.5, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65 }}
                className="cardboard-cutout w-full max-w-md p-8 sm:p-10 rounded-xl text-[#1E140B] border-2 border-[#7A5428]"
              >
                <span
                  aria-hidden="true"
                  className="tape-strip absolute -top-3.5 left-10 w-24 h-6 -rotate-3"
                  style={{ backgroundColor: 'rgba(255, 212, 0, 0.78)' }}
                />
                <span className="font-body text-xs font-extrabold uppercase tracking-[0.2em] block mb-4 opacity-75">
                  TOUR DISPATCH • NO. 25
                </span>
                <p className="font-poster text-4xl sm:text-5xl leading-[0.92] tracking-tight m-0">
                  CORPORATE CHAOS.
                  <br />
                  SANGEET NIGHTS.
                  <br />
                  FESTIVAL STAGES.
                  <br />
                  TEAM RETREATS.
                </p>
                <div className="w-full my-5" style={{ borderTop: '2px dotted rgba(30,20,11,0.4)' }} />
                <p className="font-body text-base sm:text-lg font-bold leading-snug m-0">
                  We always bring the pulse — from 15 drums in a boardroom to 200 drummers under open skies.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Diagonal Curved Gold Marquee Ribbon */}
        <div className="relative w-full overflow-hidden py-10 mt-14 -rotate-[2.5deg] scale-[1.06]">
          <div
            className="w-full py-5 sm:py-6 shadow-2xl overflow-hidden"
            style={{ backgroundColor: '#FFD400', color: '#14110E' }}
          >
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
              className="flex w-max items-center"
            >
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0">
                  {[
                    'WHEN THE CROWD NEEDS A PULSE',
                    '21 GLOBAL INSTRUMENTS',
                    'ZERO BACKING TRACKS',
                    '5,000+ LIVE SHOWS',
                    'BORN IN BANGALORE',
                  ].map((phrase) => (
                    <span
                      key={`${dup}-${phrase}`}
                      className="font-poster text-3xl sm:text-5xl md:text-6xl px-7 inline-flex items-center gap-7 whitespace-nowrap"
                    >
                      {phrase}
                      <span className="w-3.5 h-3.5 rounded-full bg-[#14110E] shrink-0" />
                    </span>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: INTERACTIVE 6-WORLD STAGE SLIDER ("SPIN IT!") ── */}
      <StageSlider navigate={navigate} />

      {/* ── SECTION 4: GIANT PINNED MANIFESTO ("TO GROOVE / TO IGNITE / TO UNITE") ── */}
      <GiantPinningShowcase />

      {/* ── SECTION 5: INSTRUMENTS & PRESS CUTOUT STRIP ── */}
      <section
        className="relative w-full paper-surface pt-16 pb-20"
        style={{ backgroundColor: '#F4F1EA', color: '#14110E' }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 relative z-10">
          {/* Instruments Sticker Shelf */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="perf-tag mb-3" style={{ backgroundColor: '#14110E', color: '#FFD400', transform: 'rotate(-1.5deg)' }}>
                21 WORLD INSTRUMENTS
              </span>
              <h2 className="font-poster text-5xl sm:text-7xl leading-none m-0">
                OUR ARSENAL
              </h2>
            </div>
            <p className="font-hand text-xl sm:text-2xl text-[#14110E]/75 m-0">
              pure wood, skin &amp; breath!
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 snap-x" style={{ scrollbarWidth: 'none' }}>
            {INSTRUMENTS.map((inst, i) => (
              <motion.div
                key={inst.name}
                whileHover={{ y: -8, rotate: i % 2 === 0 ? -2 : 2 }}
                className="shrink-0 w-[180px] sm:w-[210px] rounded-[24px] p-3 border-[2.5px] border-[#14110E] shadow-lg snap-start"
                style={{ backgroundColor: inst.bg, color: inst.ink }}
              >
                <div className="aspect-square rounded-[18px] overflow-hidden border-2 border-[#14110E] mb-3 bg-[#14110E]">
                  <img src={inst.img} alt={inst.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <p className="font-body text-[0.6rem] font-extrabold uppercase tracking-[0.16em] opacity-80 m-0">
                  {inst.origin}
                </p>
                <p className="font-poster text-2xl leading-none mt-0.5 m-0">{inst.name}</p>
                <p className="font-body text-xs font-semibold opacity-80 mt-1 m-0">{inst.role}</p>
              </motion.div>
            ))}
          </div>

          {/* Press Clippings Preview */}
          <div className="mt-20 pt-14" style={{ borderTop: '2px dotted rgba(20, 17, 14, 0.25)' }}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="perf-tag mb-3" style={{ backgroundColor: '#FF6B1A', color: '#14110E', transform: 'rotate(1.5deg)' }}>
                  WHAT&apos;S ROLLING
                </span>
                <h2 className="font-poster text-5xl sm:text-7xl leading-none m-0">
                  IN THE PRESS
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/press')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-poster text-lg tracking-wide cursor-pointer border-2 border-[#14110E] bg-[#FFD400] text-[#14110E] shadow-[4px_4px_0_#14110E] transition-transform hover:-translate-y-0.5"
              >
                READ ALL 6 CUTOUTS
                <ArrowUpRight size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {PRESS_CLIPPINGS.slice(0, 3).map((clip) => (
                <motion.button
                  key={clip.id}
                  type="button"
                  onClick={() => navigate('/press')}
                  whileHover={{ rotate: 0, y: -6 }}
                  initial={{ rotate: parseFloat(clip.rotate) }}
                  className="relative text-left p-4 rounded-xl bg-[#FFFCF7] border-2 border-[#14110E] shadow-xl cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 z-20"
                    style={{ backgroundColor: clip.tapeColor }}
                  />
                  <div className="flex items-center justify-between text-[0.65rem] font-extrabold uppercase tracking-[0.14em] mb-2 pb-2 border-b border-black/15">
                    <span className="text-[#B80F3E]">{clip.outlet}</span>
                    <span className="opacity-60">{clip.category}</span>
                  </div>
                  <div className="h-56 overflow-hidden rounded-md bg-[#EAE4D8] border border-black/10 mb-3">
                    <img
                      src={clip.image}
                      alt={clip.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h3 className="font-poster text-2xl leading-[0.95] text-[#14110E] m-0">
                    {clip.title}
                  </h3>
                  <p className="font-body text-xs font-medium text-[#14110E]/70 mt-1.5 m-0">
                    {clip.date}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: "LET'S MAKE IT LOUD!" SPLIT CTA + SCROLL-PEEL TAPE ── */}
      <MakeItLoudCTA navigate={navigate} />
    </main>
  );
}
