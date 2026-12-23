import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SHOW_WORLDS } from '../data/content';
import { ArcBiteBottom } from '../components/CurveDivider';

/**
 * /shows — "PICK YOUR PULSE" lineup page matching sweet-tape.com/products
 */
export function ShowsLineupPage({ navigate }) {
  return (
    <main className="relative w-full min-h-screen paper-surface" style={{ backgroundColor: '#FFD400', color: '#14110E' }}>
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-24">
        <div className="text-center mb-14 sm:mb-16">
          <span className="perf-tag mb-4" style={{ backgroundColor: '#14110E', color: '#FFD400', transform: 'rotate(-2deg)' }}>
            06 SIGNATURE FORMATS
          </span>
          <h1
            className="font-poster text-[#14110E] m-0"
            style={{ fontSize: 'clamp(3.6rem, 11vw, 9.5rem)', lineHeight: 0.82 }}
          >
            PICK YOUR PULSE
          </h1>
          <p className="font-body text-base sm:text-lg font-semibold max-w-xl mx-auto mt-5 text-[#14110E]/80">
            Every show runs 100% live with zero backing tracks. Pick a vibe to dive into lineup specs, galleries, and stage setup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SHOW_WORLDS.map((w, i) => (
            <motion.button
              key={w.id}
              type="button"
              onClick={() => navigate(`/shows/${w.slug}`)}
              initial={{ y: 26, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              whileHover={{ y: -8, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
              className="group relative text-left rounded-[32px] p-5 border-[3px] border-[#14110E] shadow-2xl cursor-pointer flex flex-col justify-between min-h-[420px]"
              style={{ backgroundColor: w.theme.bg, color: w.theme.ink }}
            >
              {/* Die-cut hang tab notch */}
              <span
                aria-hidden="true"
                className="mx-auto -mt-1 mb-4 w-16 h-3 rounded-full border-2 border-[#14110E]"
                style={{ backgroundColor: '#FFD400' }}
              />

              <div className="flex items-center justify-between mb-3">
                <span className="font-body text-xs font-extrabold tracking-[0.18em] opacity-80">
                  {w.code}
                </span>
                <span
                  className="perf-tag !py-1 !px-3 !pl-5 !text-[0.68rem]"
                  style={{ backgroundColor: w.theme.chipBg, color: w.theme.chipInk }}
                >
                  {w.archetypeBottom}
                </span>
              </div>

              <div className="relative w-full aspect-[4/3] rounded-[22px] overflow-hidden border-[3px] border-[#14110E] mb-4 bg-[#14110E]">
                <img
                  src={w.heroImg}
                  alt={w.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div>
                <h2 className="font-poster text-3xl sm:text-4xl leading-none m-0 mb-2">
                  {w.name}
                </h2>
                <p className="font-body text-sm font-medium opacity-90 line-clamp-2 m-0 mb-4">
                  {w.tagline}
                </p>
                <div className="flex items-center justify-between pt-3 border-t-2 border-dotted border-current/30 text-xs font-extrabold uppercase tracking-[0.14em]">
                  <span>{w.lineup}</span>
                  <span className="inline-flex items-center gap-1">
                    Explore <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </main>
  );
}

/**
 * /shows/[slug] — Deep-dive character page themed to that show's exact palette
 */
export function ShowWorldDetailPage({ slug, navigate }) {
  const index = Math.max(
    0,
    SHOW_WORLDS.findIndex((w) => w.slug === slug)
  );
  const world = SHOW_WORLDS[index] || SHOW_WORLDS[0];
  const nextWorld = SHOW_WORLDS[(index + 1) % SHOW_WORLDS.length];
  const { theme } = world;

  return (
    <main className="relative w-full min-h-screen" style={{ backgroundColor: '#F4F1EA', color: '#14110E' }}>
      {/* Character-Themed Hero */}
      <section
        className="relative w-full paper-surface pt-28 sm:pt-36 pb-20 px-5 sm:px-8"
        style={{ backgroundColor: theme.bg, color: theme.ink }}
      >
        <div className="max-w-[1320px] mx-auto relative z-10">
          <button
            type="button"
            onClick={() => navigate('/shows')}
            className="inline-flex items-center gap-2 font-body text-xs font-extrabold uppercase tracking-[0.18em] mb-8 px-4 py-2 rounded-full border-2 cursor-pointer bg-transparent"
            style={{ borderColor: theme.ink, color: theme.ink }}
          >
            <ArrowLeft size={14} /> All 6 Shows
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span
                className="perf-tag mb-4"
                style={{ backgroundColor: theme.chipBg, color: theme.chipInk, transform: 'rotate(-2deg)' }}
              >
                {world.code} • {world.kicker}
              </span>
              <h1
                className="font-poster m-0"
                style={{ fontSize: 'clamp(3.6rem, 9.2vw, 7.6rem)', lineHeight: 0.82 }}
              >
                {world.name}
              </h1>
              <p className="font-body text-base sm:text-xl font-semibold mt-5 leading-snug max-w-lg opacity-95">
                {world.longDesc}
              </p>

              <div className="flex flex-wrap gap-3 mt-7">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-poster text-xl tracking-wide cursor-pointer border-2 border-[#14110E] shadow-[5px_5px_0_#14110E]"
                  style={{ backgroundColor: theme.chipBg, color: theme.chipInk }}
                >
                  BOOK THIS SHOW <ArrowUpRight size={19} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <span
                aria-hidden="true"
                className="tape-strip absolute -top-4 left-12 w-24 h-7 z-20 -rotate-3"
                style={{ backgroundColor: theme.tape }}
              />
              <div className="rounded-[34px] overflow-hidden border-[4px] border-[#14110E] shadow-2xl aspect-[4/3] bg-[#14110E]">
                <img src={world.heroImg} alt={world.name} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ArcBiteBottom topColor={theme.bg} bottomColor="#F4F1EA" />

      {/* Specs & Highlights */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {world.specs.map((sp) => (
            <div
              key={sp.label}
              className="p-5 rounded-2xl border-2 border-[#14110E] bg-[#FFFCF7] shadow-[4px_4px_0_#14110E]"
            >
              <span className="font-body text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-[#B80F3E]">
                {sp.label}
              </span>
              <p className="font-poster text-2xl sm:text-3xl leading-none mt-2 m-0 text-[#14110E]">
                {sp.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-poster text-4xl sm:text-5xl m-0 mb-5">SUPER POWERS</h2>
            <ul className="space-y-4 list-none p-0 m-0">
              {world.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 p-4 rounded-2xl border-2 border-[#14110E] bg-[#FDFBE8]"
                >
                  <CheckCircle2 className="shrink-0 mt-0.5 text-[#0E5C38]" size={20} />
                  <span className="font-body text-sm sm:text-base font-semibold">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-poster text-4xl sm:text-5xl m-0 mb-5">STAGE GALLERY</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {world.gallery.map((img, i) => (
                <div
                  key={img + i}
                  className="relative rounded-[24px] overflow-hidden border-[3px] border-[#14110E] shadow-xl aspect-[4/5]"
                  style={{ transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)` }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Next Up Banner */}
      <button
        type="button"
        onClick={() => navigate(`/shows/${nextWorld.slug}`)}
        className="w-full text-left py-14 sm:py-20 px-5 sm:px-8 border-t-[3px] border-[#14110E] cursor-pointer transition-colors hover:brightness-95"
        style={{ backgroundColor: nextWorld.theme.bg, color: nextWorld.theme.ink }}
      >
        <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-body text-xs font-extrabold uppercase tracking-[0.2em] opacity-80 block mb-2">
              NEXT UP →
            </span>
            <span className="font-poster text-5xl sm:text-7xl leading-none">{nextWorld.name}</span>
          </div>
          <span
            className="w-16 h-16 rounded-full flex items-center justify-center border-2 border-[#14110E] shrink-0"
            style={{ backgroundColor: nextWorld.theme.chipBg, color: nextWorld.theme.chipInk }}
          >
            <ArrowUpRight size={28} />
          </span>
        </div>
      </button>
    </main>
  );
}
