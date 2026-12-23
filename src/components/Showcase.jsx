import React, { useMemo, useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { stageMoments } from '../data/stageData';

const EASE = [0.22, 1, 0.36, 1];
const FILTER_GROUPS = ['All', 'Festivals', 'Corporate', 'Live Shows'];

// Curated exhibition layout matching every photograph's true natural orientation
// (zero letterbox bars, zero awkward crops, alternating wide/portrait magazine rhythm)
const EXHIBITION_META = {
  oktoberfest: {
    span: 'lg:col-span-8',
    aspect: 'aspect-[16/10]',
    offset: '',
    swatch: '#EBE4D8',
    primarySrc: '/images/live/music-festival.webp',
    primaryPos: 'center 45%',
    hoverSrc: '/images/live/dj-percussion.webp',
    hoverPos: 'center 38%',
    parallax: [-28, 22],
  },
  'corporate-gala': {
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/5]',
    offset: 'lg:mt-24',
    swatch: '#EFE1D6',
    primarySrc: '/images/live/corporate-gala.webp',
    primaryPos: 'center 74%',
    hoverSrc: '/images/live/drum-workshop.webp',
    hoverPos: 'center 45%',
    parallax: [42, -32],
  },
  'flute-fusion': {
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/5]',
    offset: 'lg:mt-14',
    swatch: '#F3E9CE',
    primarySrc: '/images/gallery/flute-stage.webp',
    primaryPos: 'center 22%',
    hoverSrc: '/images/perc-image.webp',
    hoverPos: 'center 50%',
    parallax: [48, -28],
  },
  'oslo-night': {
    span: 'lg:col-span-8',
    aspect: 'aspect-[16/10]',
    offset: '',
    swatch: '#EEDDD8',
    primarySrc: '/images/live/oslo-night.webp',
    primaryPos: 'center 30%',
    hoverSrc: '/images/gallery/flute-stage.webp',
    hoverPos: 'center 22%',
    parallax: [-24, 30],
  },
  'drum-circle': {
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3]',
    offset: 'lg:mt-16',
    swatch: '#E0E8DC',
    primarySrc: '/images/live/team-building.webp',
    primaryPos: 'center 46%',
    hoverSrc: '/images/live/drum-circle-2.webp',
    hoverPos: 'center 40%',
    parallax: [34, -22],
  },
  'dj-x-percussion': {
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10]',
    offset: '',
    swatch: '#DFE5EC',
    primarySrc: '/images/live/dj-percussion.webp',
    primaryPos: 'center 38%',
    hoverSrc: '/images/live/music-festival.webp',
    hoverPos: 'center 45%',
    parallax: [-20, 26],
  },
};

// Display sequence for the 3-row alternating exhibition:
// Row 1: 8 (Oktoberfest) + 4 (Corporate Gala)
// Row 2: 4 (Flute Fusion) + 8 (Oslo Night)
// Row 3: 5 (Drum Circle) + 7 (DJ × Percussion)
const EXHIBITION_ORDER = [
  'oktoberfest',
  'corporate-gala',
  'flute-fusion',
  'oslo-night',
  'drum-circle',
  'dj-x-percussion',
];

const ExhibitionPlate = React.forwardRef(function ExhibitionPlate(
  {
    item,
    meta,
    index,
    isFiltered,
    hoveredSlug,
    onEnter,
    onLeave,
    onOpen,
    smoothScroll,
    prefersReducedMotion,
  },
  ref
) {
  const isHovered = hoveredSlug === item.slug;
  const isDimmed = hoveredSlug !== null && !isHovered;

  const yOffset = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion || isFiltered ? [0, 0] : meta.parallax
  );

  const imgParallax = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-3%', '3%']
  );

  const spanClass = isFiltered ? 'lg:col-span-6' : meta.span;
  const aspectClass = isFiltered ? 'aspect-[16/10]' : meta.aspect;
  const offsetClass = isFiltered ? '' : meta.offset;

  return (
    <motion.article
      ref={ref}
      layout
      style={{ y: yOffset }}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{
        duration: 0.65,
        delay: Math.min((index % 2) * 0.06, 0.1),
        ease: EASE,
        layout: { duration: 0.45, ease: EASE },
      }}
      className={`${spanClass} ${offsetClass} will-change-transform`}
    >
      <a
        href={item.href}
        onClick={(e) => onOpen(e, item.href)}
        onMouseEnter={() => onEnter(item)}
        onMouseLeave={onLeave}
        onFocus={() => onEnter(item)}
        onBlur={onLeave}
        aria-label={`Open ${item.title} — ${item.routeLabel}`}
        className="group block no-underline text-[#141210] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141210] focus-visible:ring-offset-4"
        style={{
          opacity: isDimmed ? 0.36 : 1,
          transition: 'opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        data-cursor-hover
      >
        {/* Pure Unobstructed Exhibition Photograph — zero badges, zero scrims, zero card borders */}
        <div
          className={`relative w-full ${aspectClass} overflow-hidden bg-[#EFEAE2]`}
          style={{ borderRadius: '6px' }}
        >
          {/* Base Photograph */}
          <motion.img
            src={meta.primarySrc}
            alt={`${item.title} — ${item.location}`}
            loading={index < 2 ? 'eager' : 'lazy'}
            style={{
              y: imgParallax,
              scale: isHovered && !prefersReducedMotion ? 1.09 : 1.06,
              objectPosition: meta.primaryPos,
              filter: isDimmed ? 'grayscale(45%)' : 'grayscale(0%)',
              transition:
                'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), filter 0.55s ease',
            }}
            className="absolute inset-0 w-full h-full object-cover block will-change-transform"
          />

          {/* Alternate Contact-Sheet Angle — smooth opposing clip-path curtain wipe on hover */}
          {!prefersReducedMotion && meta.hoverSrc && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{
                clipPath: isHovered
                  ? 'inset(0% 0% 0% 0%)'
                  : 'inset(100% 0% 0% 0%)',
                transition: 'clip-path 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <img
                src={meta.hoverSrc}
                alt=""
                loading="eager"
                className="w-full h-full object-cover block"
                style={{
                  objectPosition: meta.hoverPos || 'center',
                  transform: isHovered ? 'scale(1.02)' : 'scale(1.1)',
                  transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>
          )}
        </div>

        {/* Knife-Clean Swiss Caption Bar Underneath */}
        <div className="pt-4 sm:pt-5 pb-1 flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-4 border-t border-black/15 pt-3.5">
            <div className="flex items-baseline gap-3.5 min-w-0">
              <span className="font-mono text-[11.5px] font-medium text-[#141210]/45 tabular-nums shrink-0">
                {item.chapterNum}
              </span>
              <h3
                className={`m-0 leading-[0.96] truncate transition-all duration-500 ${
                  isHovered ? 'font-viv-it translate-x-1' : 'font-viv-serif'
                }`}
                style={{
                  fontSize:
                    !isFiltered && spanClass === 'lg:col-span-8'
                      ? 'clamp(2.3rem, 3.6vw, 3.5rem)'
                      : 'clamp(2rem, 2.7vw, 2.75rem)',
                  letterSpacing: '-0.025em',
                  color: '#141210',
                }}
              >
                {item.title}
              </h3>
            </div>

            <span className="inline-flex items-center gap-1.5 font-viv-sans text-[12.5px] font-medium text-[#141210]/70 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
              <span className="hidden sm:inline">
                {item.routeLabel === 'Stage Story' ? 'Stage Story' : 'Show Page'}
              </span>
              <ArrowUpRight
                size={15}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-4 pl-7 sm:pl-8 font-viv-sans text-[13.5px] sm:text-[14px] text-[#141210]/60">
            <span className="truncate">{item.excerpt}</span>
            <span className="hidden md:inline font-mono text-[11px] uppercase tracking-[0.08em] text-[#141210]/45 shrink-0">
              {item.lineup}
            </span>
          </div>
        </div>
      </a>
    </motion.article>
  );
});

export default function Showcase({ navigate }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState('All');
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [cursorVisible, setCursorVisible] = useState(false);

  // Smooth spring-tracked magnetic circular cursor badge on desktop gallery hover
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const smoothCursorX = useSpring(cursorX, { stiffness: 360, damping: 32, mass: 0.45 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 360, damping: 32, mass: 0.45 });

  // Section scroll progress powering subtle opposite-direction column parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Gentle scroll-parting ghost display wordmark linking Arsenal -> On stage seamlessly
  const ghostX = useTransform(smoothScroll, [0, 0.55], ['-6%', '4%']);
  const headingY = useTransform(smoothScroll, [0, 0.3], [24, 0]);

  const orderedMoments = useMemo(() => {
    const bySlug = Object.fromEntries(stageMoments.map((m) => [m.slug, m]));
    return EXHIBITION_ORDER.map((slug) => bySlug[slug]).filter(Boolean);
  }, []);

  const visibleMoments = useMemo(() => {
    if (filter === 'All') return orderedMoments;
    return orderedMoments.filter((item) => item.filterGroup === filter);
  }, [filter, orderedMoments]);

  const hoveredItem = useMemo(
    () => orderedMoments.find((m) => m.slug === hoveredSlug) || null,
    [hoveredSlug, orderedMoments]
  );

  // Seamless full-surface pigment flood matching Hero.jsx & SiteFooter.jsx DNA
  const sectionBg = hoveredSlug ? EXHIBITION_META[hoveredSlug]?.swatch || '#FFFFFF' : '#FFFFFF';

  useEffect(() => {
    if (!hoveredSlug) {
      setCursorVisible(false);
    }
  }, [hoveredSlug]);

  useEffect(() => {
    const active = cursorVisible && Boolean(hoveredItem);
    document.body.classList.toggle('stage-disc-active', active);
    return () => {
      document.body.classList.remove('stage-disc-active');
    };
  }, [cursorVisible, hoveredItem]);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  const handleEnter = (item) => {
    setHoveredSlug(item.slug);
    setCursorVisible(true);
  };

  const handleLeave = () => {
    setHoveredSlug(null);
    setCursorVisible(false);
  };

  const openPage = (e, href) => {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0)) return;
    if (e) e.preventDefault();
    if (navigate) {
      navigate(href);
    } else {
      window.history.pushState({}, '', href);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="on-stage-heading"
      onPointerMove={handlePointerMove}
      onMouseLeave={handleLeave}
      className="bg-section scroll-mt-16 relative w-full overflow-x-clip text-[#141210]"
      style={{
        backgroundColor: sectionBg,
        transition: 'background-color 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
        padding: 'clamp(36px, 5.5vh, 72px) 0 clamp(84px, 12vh, 148px)',
      }}
    >
      {/* Whisper-Subtle Scroll-Gliding Ghost Wordmark bridging directly out of The Sound Arsenal */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none w-full overflow-hidden mb-6 sm:mb-8"
      >
        <motion.div
          style={{
            x: prefersReducedMotion ? '0%' : ghostX,
            fontSize: 'clamp(4.4rem, 15.5vw, 15rem)',
            lineHeight: 0.82,
            letterSpacing: '-0.03em',
            color: hoveredSlug ? 'rgba(20, 18, 16, 0.055)' : 'rgba(20, 18, 16, 0.035)',
            transition: 'color 0.6s ease',
          }}
          className="font-poster whitespace-nowrap px-4 sm:px-7 lg:px-10"
        >
          FROM ARSENAL TO STAGE · 5,000+ LIVE SETS
        </motion.div>
      </div>

      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-4 sm:px-7 lg:px-10">
        {/* ── Editorial Split Header (Zero Clutter, Zero Pills) ── */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: headingY }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-14 border-b border-black/15"
        >
          <div className="flex flex-col gap-2.5">
            <h2
              id="on-stage-heading"
              className="m-0 flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 select-none"
            >
              <span
                className="font-viv-serif text-[#141210] leading-[0.94]"
                style={{
                  fontSize: 'clamp(3.2rem, 6.8vw, 6.2rem)',
                  letterSpacing: '-0.025em',
                }}
              >
                On
              </span>
              <span
                className="font-viv-it leading-[1.02]"
                style={{
                  color: '#E5B800',
                  WebkitTextStroke: '1.3px #141210',
                  paintOrder: 'stroke fill',
                  paddingRight: '0.06em',
                  fontSize: 'clamp(3.4rem, 7.2vw, 6.6rem)',
                  letterSpacing: '-0.02em',
                }}
              >
                stage.
              </span>
            </h2>
            <p className="m-0 font-hand text-[20px] sm:text-[23px] text-[#141210]/68 leading-snug">
              six rooms across Bangalore, India &amp; Oslo — hover to peek, click to enter.
            </p>
          </div>

          {/* Pure Typographic Sweeping-Underline Filter Row (Zero Pill Boxes) */}
          <div
            role="tablist"
            aria-label="Filter stage showcase"
            className="flex flex-wrap sm:flex-nowrap shrink-0 items-center gap-x-5 lg:gap-x-7 gap-y-2 pb-1"
          >
            {FILTER_GROUPS.map((group) => {
              const isSelected = filter === group;
              const count =
                group === 'All'
                  ? orderedMoments.length
                  : orderedMoments.filter((m) => m.filterGroup === group).length;

              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setFilter(group);
                    setHoveredSlug(null);
                  }}
                  className={`relative border-0 bg-transparent p-0 pb-1.5 font-viv-sans text-[14px] sm:text-[15px] cursor-pointer transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141210] ${
                    isSelected
                      ? 'text-[#141210] font-semibold'
                      : 'text-[#141210]/45 hover:text-[#141210] font-medium'
                  }`}
                  data-cursor-hover
                >
                  <span className="inline-flex items-baseline gap-1.5">
                    <span>{group}</span>
                    <sup className="font-mono text-[10px] tabular-nums opacity-70">
                      {String(count).padStart(2, '0')}
                    </sup>
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="stageEditorialUnderline"
                      transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#141210]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ── Asymmetric Museum Exhibition Wall (8+4, 4+8, 5+7) ── */}
        <motion.div
          layout
          className={`pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-x-6 lg:gap-x-10 ${
            filter === 'All' ? 'gap-y-16 sm:gap-y-24 lg:gap-y-28' : 'gap-y-14 sm:gap-y-16'
          } items-start`}
        >
          <AnimatePresence mode="sync">
            {visibleMoments.map((item, idx) => (
              <ExhibitionPlate
                key={item.slug}
                item={item}
                meta={EXHIBITION_META[item.slug] || EXHIBITION_META.oktoberfest}
                index={idx}
                isFiltered={filter !== 'All'}
                hoveredSlug={hoveredSlug}
                onEnter={handleEnter}
                onLeave={handleLeave}
                onOpen={openPage}
                smoothScroll={smoothScroll}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>
        {/* ── Quiet Minimal Archive Closer Leading Smoothly Into VideoSection ── */}
        <div className="mt-16 sm:mt-24 pt-6 border-t border-black/10 flex flex-wrap items-baseline justify-between gap-4 font-viv-sans text-[13.5px] text-[#141210]/55">
          <span>
            5,000+ live stages · Zero backing tracks · Bangalore &amp; worldwide
          </span>
          <a
            href="#stage-reel"
            className="viv-link viv-link--thin font-semibold text-[#141210]"
            data-cursor-hover
          >
            Watch Live Reel ↓
          </a>
        </div>
      </div>

      {/* ── Bespoke Magnetic Floating Circular Disc Following Cursor on Desktop ── */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothCursorX,
            y: smoothCursorY,
          }}
          initial={false}
          animate={{
            opacity: cursorVisible && hoveredItem ? 1 : 0,
            scale: cursorVisible && hoveredItem ? 1 : 0.45,
          }}
          transition={{ duration: 0.28, ease: EASE }}
          className="pointer-events-none hidden lg:flex fixed top-0 left-0 -ml-[46px] -mt-[46px] w-[92px] h-[92px] rounded-full bg-[#141210] text-[#E5B800] z-[940] flex-col items-center justify-center gap-0.5 shadow-2xl"
        >
          <ArrowUpRight size={19} strokeWidth={1.9} />
          <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] leading-none">
            {hoveredItem?.routeLabel === 'Stage Story' ? 'Story' : 'Show'}
          </span>
        </motion.div>
      )}
    </section>
  );
}
