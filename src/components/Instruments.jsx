import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { showTypes } from '../data/showData';
import { jumpToBooking } from '../lib/booking';

const SHOW_LINES = [
  'Indian melody × world drums — 6 to 8 artists live.',
  'Everyone in the room gets a drum — 15 to 500+ guests.',
  'Live percussion layered straight onto the DJ dancefloor.',
];

// Fresh angles from showData galleries so panels don't repeat Hero photos
const PANEL_IMAGES = [
  showTypes[0]?.gallery?.[2] || showTypes[0]?.heroImage,
  showTypes[1]?.gallery?.[1] || showTypes[1]?.heroImage,
  showTypes[2]?.gallery?.[1] || showTypes[2]?.heroImage,
];

// Single show panel with subtle scroll-linked image scale & numeral counter-parallax
const ShowPanel = ({ show, idx, smooth, prefersReducedMotion, navigate }) => {
  const start = 0.16 + idx * 0.25;
  const mid = start + 0.14;
  const end = Math.min(1, start + 0.32);

  const imgScale = useTransform(smooth, [start - 0.1, mid, end], [1.14, 1.0, 1.08]);
  const numX = useTransform(smooth, [start - 0.1, end], [70, -70]);

  const openShow = (e) => {
    e.preventDefault();
    if (navigate) navigate(`/shows/${show.slug}`);
  };

  return (
    <article className="relative w-[100vw] h-full shrink-0 grid grid-cols-12 items-center gap-10 px-14 xl:px-20 pt-20 pb-12 overflow-hidden">
      {/* Depth-drifting giant background numeral */}
      <motion.span
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: numX, willChange: 'transform' }}
        className="pointer-events-none select-none font-poster absolute -bottom-12 right-8 text-white/5 leading-none"
      >
        <span style={{ fontSize: 'clamp(14rem, 28vw, 26rem)' }}>
          {String(idx + 1).padStart(2, '0')}
        </span>
      </motion.span>

      {/* Sharp Full-Height Stage Plate — clickable link to show detail page */}
      <a
        href={`/shows/${show.slug}`}
        onClick={openShow}
        aria-label={`Open ${show.title} show details`}
        className={`group block col-span-7 relative z-10 h-[74vh] overflow-hidden bg-[#181816] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B800] ${idx === 1 ? 'order-2' : ''}`}
        data-cursor-hover
      >
        <motion.img
          src={PANEL_IMAGES[idx] || show.heroImage}
          alt={show.title}
          loading="lazy"
          style={prefersReducedMotion ? undefined : { scale: imgScale, willChange: 'transform' }}
          className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-90"
        />
        <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-[#0B0B0A]/85 text-[#E5B800] px-4 py-2 font-viv-sans text-[13px] font-semibold opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <span>Open Show</span>
          <ArrowUpRight size={14} strokeWidth={1.8} />
        </span>
      </a>

      {/* Pure Minimal Editorial Copy — zero eyebrow labels */}
      <div className={`col-span-5 relative z-10 flex flex-col items-start gap-6 ${idx === 1 ? 'order-1 pr-6' : 'pl-4'}`}>
        <h3
          className="font-viv-serif m-0 text-white"
          style={{
            fontSize: 'clamp(3.8rem, 6.4vw, 6.2rem)',
            lineHeight: 0.9,
            letterSpacing: '-0.025em',
          }}
        >
          {show.title}
        </h3>

        <p className="font-viv-it text-[23px] text-white/75 m-0 leading-snug max-w-[420px]">
          {SHOW_LINES[idx]}
        </p>

        <p className="font-viv-sans text-[15px] leading-[1.6] text-white/60 m-0 max-w-[400px]">
          {show.cardDescription}
        </p>

        <div className="flex items-center gap-7 pt-2 font-viv-sans text-[14px] font-medium">
          <button
            type="button"
            onClick={(e) => jumpToBooking(e, show.title)}
            className="inline-flex items-center gap-2 rounded-[12px] bg-[#E5B800] text-[#0B0B0A] border-0 px-7 py-3.5 cursor-pointer font-semibold hover:bg-white transition-colors duration-300"
            data-cursor-hover
          >
            <span>Book Set</span>
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </button>
          <a
            href={`/shows/${show.slug}`}
            onClick={openShow}
            className="viv-link viv-link--thin text-white/85 hover:text-[#E5B800] transition-colors"
          >
            View Details
          </a>
        </div>
      </div>
    </article>
  );
};

export default function Instruments({ navigate }) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [chapter, setChapter] = useState(1);

  // 0.00 -> 0.18 : Multi-layer portal curtain peel (#FFFFFF -> #0B0B0A) with zooming drum kit
  // 0.18 -> 0.96 : Smooth GPU horizontal glide across 4 panels (0% -> -75% of 400vw)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 105, damping: 28, restDelta: 0.001 });

  const portalClip = useTransform(
    smooth,
    [0.0, 0.17],
    ['inset(14% 18% 14% 18%)', 'inset(0% 0% 0% 0%)']
  );
  const portalImgScale = useTransform(smooth, [0.0, 0.22], [1.28, 1.0]);
  const portalImgY = useTransform(smooth, [0.0, 0.24], ['6%', '-4%']);
  const headlineScale = useTransform(smooth, [0.0, 0.18], [0.88, 1.0]);
  const headlineOpacity = useTransform(smooth, [0.0, 0.08, 0.24], [0.8, 1, 0.95]);
  const hudOpacity = useTransform(smooth, [0.11, 0.18], [0, 1]);

  const trackX = useTransform(smooth, [0.18, 0.96], ['0%', '-75%']);
  const progressScaleX = useTransform(smooth, [0.14, 0.96], [0.08, 1]);

  useMotionValueEvent(smooth, 'change', (v) => {
    const next = v < 0.30 ? 1 : v < 0.56 ? 2 : v < 0.80 ? 3 : 4;
    setChapter((prev) => (prev === next ? prev : next));
  });

  const openShow = (e, slug) => {
    e.preventDefault();
    if (navigate) navigate(`/shows/${slug}`);
  };

  return (
    <section
      ref={containerRef}
      id="instruments"
      className="bg-section relative w-full bg-white text-white lg:h-[310vh]"
      style={{ backgroundColor: '#ffffff' }}
    >
      {/* ── DESKTOP: Multi-Layer Portal Expand + 4-Panel Horizontal Cinema ── */}
      <div className="hidden lg:block sticky top-0 h-[100svh] w-full overflow-hidden bg-white">
        <motion.div
          style={{
            clipPath: prefersReducedMotion ? 'inset(0% 0% 0% 0%)' : portalClip,
            willChange: 'clip-path',
          }}
          className="relative w-full h-full bg-[#0B0B0A] text-[#F7F4EE] overflow-hidden"
        >
          {/* Minimal Right Progress Counter (fades in once portal opens full-bleed; zero eyebrow) */}
          <motion.div
            style={{ opacity: prefersReducedMotion ? 1 : hudOpacity }}
            className="absolute right-10 top-24 z-30 flex items-center gap-4 pointer-events-none"
          >
            <div className="w-28 h-px bg-white/20 relative overflow-hidden">
              <motion.div
                style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
                className="absolute inset-0 bg-[#E5B800]"
              />
            </div>
            <span className="font-viv-sans text-[12px] font-medium text-white/85 tabular-nums">
              {String(chapter).padStart(2, '0')} / 04
            </span>
          </motion.div>

          {/* 4 Full-Viewport Panels (400vw wide) */}
          <motion.div
            style={{
              x: prefersReducedMotion ? '0%' : trackX,
              willChange: 'transform',
            }}
            className="flex h-full w-[400vw]"
          >
            {/* PANEL 1: Dramatic Chiaroscuro Portal (new perc-image.webp, zero eyebrow, zero hint text) */}
            <div className="relative w-[100vw] h-full shrink-0 flex flex-col justify-center items-center px-12 text-center overflow-hidden">
              <motion.img
                src="/images/perc-image.webp"
                alt="Beat Gurus acoustic percussion instruments"
                style={prefersReducedMotion ? undefined : { scale: portalImgScale, y: portalImgY, willChange: 'transform' }}
                className="absolute inset-0 w-full h-full object-cover opacity-55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-black/35"
              />
              <motion.h2
                style={{
                  scale: prefersReducedMotion ? 1 : headlineScale,
                  opacity: prefersReducedMotion ? 1 : headlineOpacity,
                  fontSize: 'clamp(4.4rem, 9.2vw, 9rem)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.025em',
                }}
                className="relative z-10 font-viv-serif m-0 text-white max-w-[1020px]"
              >
                Three ways we <span className="font-viv-it text-[#E5B800]">move</span> a room.
              </motion.h2>
            </div>

            {/* PANELS 2–4: Live Show Billboards with parallax zoom & depth numerals */}
            {showTypes.map((show, idx) => (
              <ShowPanel
                key={show.slug}
                show={show}
                idx={idx}
                smooth={smooth}
                prefersReducedMotion={prefersReducedMotion}
                navigate={navigate}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ── MOBILE / TABLET: Animated Portal Reveal + Snap-Swipe Cinema Deck ── */}
      <div className="lg:hidden bg-[#0B0B0A] text-white pt-10 pb-14 flex flex-col gap-8 overflow-hidden">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-4 relative aspect-[16/10] overflow-hidden rounded-[22px] flex items-center justify-center p-6 text-center bg-[#151513]"
        >
          <img
            src="/images/perc-image.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/30" />
          <h2 className="relative z-10 font-viv-serif m-0 text-white" style={{ fontSize: 'clamp(2.2rem, 8.2vw, 3.6rem)', lineHeight: 0.96 }}>
            Three ways we <span className="font-viv-it text-[#E5B800]">move</span> a room.
          </h2>
        </motion.div>

        <div className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {showTypes.map((show, idx) => (
            <motion.article
              key={show.slug}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="snap-center shrink-0 w-[84vw] max-w-[360px] rounded-[24px] overflow-hidden bg-[#151513] border border-white/10 flex flex-col justify-between"
            >
              <a
                href={`/shows/${show.slug}`}
                onClick={(e) => openShow(e, show.slug)}
                aria-label={`Open ${show.title} show details`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#1a1a1a] cursor-pointer"
              >
                <img
                  src={PANEL_IMAGES[idx] || show.heroImage}
                  alt={show.title}
                  loading="lazy"
                  className="w-full h-full object-cover block"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#0B0B0A]/80 backdrop-blur-sm text-[#E5B800] px-3 py-1 font-viv-sans text-[11px] font-bold tabular-nums">
                  {String(idx + 1).padStart(2, '0')} / {String(showTypes.length).padStart(2, '0')}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#E5B800] text-[#0B0B0A] px-3 py-1.5 font-viv-sans text-[11.5px] font-bold">
                  <span>Open</span>
                  <ArrowUpRight size={12} strokeWidth={2.2} />
                </span>
              </a>

              <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-2">
                  <h3 className="font-viv-serif m-0 text-[34px] leading-none text-white">{show.title}</h3>
                  <p className="font-viv-it text-[18px] text-[#E5B800] m-0 leading-snug">{SHOW_LINES[idx]}</p>
                  <p className="font-viv-sans text-[13.5px] leading-relaxed text-white/65 m-0">{show.cardDescription}</p>
                </div>

                <div className="flex items-center gap-4 pt-2 border-t border-white/10 font-viv-sans text-[13px] font-medium">
                  <button
                    type="button"
                    onClick={(e) => jumpToBooking(e, show.title)}
                    className="rounded-[12px] bg-[#E5B800] text-[#0B0B0A] border-0 px-5 py-2.5 font-semibold cursor-pointer"
                  >
                    Book Set
                  </button>
                  <a href={`/shows/${show.slug}`} onClick={(e) => openShow(e, show.slug)} className="text-white/85 underline">
                    Details
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 -mt-3">
          {showTypes.map((s, i) => (
            <span
              key={s.slug}
              aria-hidden="true"
              className="h-1.5 rounded-full bg-white/30"
              style={{ width: i === 0 ? '20px' : '6px', backgroundColor: i === 0 ? '#E5B800' : undefined }}
            />
          ))}
          <span className="font-viv-sans text-[11px] uppercase tracking-[0.14em] text-white/45 ml-2">
            Swipe sets
          </span>
        </div>
      </div>
    </section>
  );
}
