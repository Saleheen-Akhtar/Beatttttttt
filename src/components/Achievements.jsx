import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { getMilestones } from '../sanity/api';

// Verified press & festival features with real publication dates and SEO-rich summaries
const achievements = [
  {
    _id: '1',
    num: '01',
    outlet: 'The Hindu',
    date: 'Sept 2024',
    title: 'All-Woman Ensemble at Ganesha Habba',
    excerpt:
      'Beat Gurus trained 120 women aged 16 to 67 to lead every night of the 62nd Bengaluru Ganesh Utsava with live acoustic percussion.',
    image: '/assets/achievements/IMG-20260503-WA0038.webp',
    fullImage: '/assets/achievements/IMG-20260503-WA0038.webp',
    alt: 'The Hindu newspaper article on Beat Gurus 120-woman percussion ensemble at Bengaluru Ganesh Utsava',
  },
  {
    _id: '2',
    num: '02',
    outlet: 'Bangalore Times',
    date: 'Sept 2025',
    title: '200 Participants Drum Up Devotion',
    excerpt:
      'Two hundred performers aged 14 to 65 — homemakers, students, and musicians — united live for the Maha Mangalaarti.',
    image: '/assets/achievements/bangalore-times-200.webp',
    fullImage: '/assets/achievements/bangalore-times-200.webp',
    alt: 'Bangalore Times feature covering 200 Beat Gurus drum circle participants for Ganesha Habba',
  },
  {
    _id: '3',
    num: '03',
    outlet: 'Vijay Karnataka',
    date: 'Apr 2026',
    title: '25 Years & 5,000+ Live Shows',
    excerpt:
      'Front-page retrospective highlighting over 3,000 corporate shows, 21 global folk instruments, and international performances across Europe and Asia.',
    image: '/assets/achievements/IMG-20260503-WA0042.webp',
    fullImage: '/assets/achievements/IMG-20260503-WA0042.webp',
    alt: 'Vijay Karnataka front-page profile celebrating Beat Gurus 25 years and 5000 live performances',
  },
  {
    _id: '4',
    num: '04',
    outlet: 'Sentia 2018',
    date: 'Mar 2018',
    title: 'Mainstage Headliner Alongside Sonu Nigam',
    excerpt:
      'Billed as Day 3 mainstage headliner between Sonu Nigam Live and Battle of Bands at MITE, Mangalore.',
    image: '/assets/achievements/IMG-20260503-WA0036.webp',
    fullImage: '/assets/achievements/IMG-20260503-WA0036.webp',
    alt: 'Sentia 2018 festival poster featuring Beat Gurus Live alongside Sonu Nigam',
  },
  {
    _id: '5',
    num: '05',
    outlet: 'The New Indian Express',
    date: 'Dec 2022',
    title: 'New Year Fusion Fun at Feathers',
    excerpt:
      'Spotlight on Beat Gurus’ high-energy African trance tribal fusion set blending djembe, darbuka, didgeridoo, and flute.',
    image: '/assets/achievements/express-feathers.webp',
    fullImage: '/assets/achievements/express-feathers.webp',
    alt: 'The New Indian Express article covering Beat Gurus New Year Fusion concert at Feathers',
  },
  {
    _id: '6',
    num: '06',
    outlet: 'Vijay Karnataka',
    date: 'Oct 2024',
    title: 'VK Street Sambhrama — Yuva Dasara',
    excerpt:
      'Opening Jayanagar’s day-long cultural street festival in Bangalore with live, unplugged community drumming.',
    image: '/assets/achievements/IMG-20260503-WA0040.webp',
    fullImage: '/assets/achievements/IMG-20260503-WA0040.webp',
    alt: 'Vijay Karnataka press coverage of Beat Gurus opening VK Street Sambhrama at Yuva Dasara',
  },
];

const ZOOM_STEPS = [1, 1.6, 2.25];
const EASE_VAULT = [0.22, 1, 0.36, 1];
const LOUPE_SIZE = 180;
const LOUPE_ZOOM = 2.35;

// Distinct fanning poses around the active rounded broadsheet sheet
const getDeckPose = (offset, total) => {
  let rel = offset;
  if (rel > total / 2) rel -= total;
  if (rel < -total / 2) rel += total;

  if (rel === 0) return { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 30 };
  if (rel === 1) return { x: 76, y: 18, rotate: 6.5, scale: 0.9, opacity: 0.72, zIndex: 20 };
  if (rel === -1) return { x: -76, y: 20, rotate: -6.5, scale: 0.9, opacity: 0.72, zIndex: 19 };
  if (rel === 2) return { x: 134, y: 40, rotate: 12.5, scale: 0.8, opacity: 0.38, zIndex: 10 };
  if (rel === -2) return { x: -134, y: 42, rotate: -12.5, scale: 0.8, opacity: 0.38, zIndex: 9 };
  return { x: 0, y: 54, rotate: -3, scale: 0.74, opacity: 0.16, zIndex: 5 };
};

const PressLightbox = ({ items, activeIndex, onClose, onNavigate }) => {
  const [zoomIdx, setZoomIdx] = useState(0);
  const item = items[activeIndex];
  const zoom = ZOOM_STEPS[zoomIdx];

  useEffect(() => { setZoomIdx(0); }, [activeIndex]);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [onClose, onNavigate]);

  if (!item) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.outlet} press clipping`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[1200] flex flex-col bg-[#0E0D0B]/95 text-white p-3 sm:p-5"
    >
      <div className="flex items-center justify-between px-5 py-3.5 rounded-[18px] bg-[#F5F1EC] text-[#1A1A1A] border border-black/10">
        <span className="font-viv-sans text-[13px] font-semibold uppercase tracking-[0.06em]">
          {item.outlet || item.tag} · {item.date || ''} · {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomIdx((z) => Math.max(0, z - 1))}
            disabled={zoomIdx === 0}
            aria-label="Zoom out"
            className="w-9 h-9 rounded-full border border-black/20 text-[#1A1A1A] bg-white flex items-center justify-center cursor-pointer disabled:opacity-30 hover:bg-[#1A1A1A] hover:text-white transition-colors"
          >
            <ZoomOut size={15} />
          </button>
          <button
            type="button"
            onClick={() => setZoomIdx((z) => Math.min(ZOOM_STEPS.length - 1, z + 1))}
            disabled={zoomIdx === ZOOM_STEPS.length - 1}
            aria-label="Zoom in"
            className="w-9 h-9 rounded-full border border-black/20 text-[#1A1A1A] bg-white flex items-center justify-center cursor-pointer disabled:opacity-30 hover:bg-[#1A1A1A] hover:text-white transition-colors"
          >
            <ZoomIn size={15} />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close press viewer"
            className="ml-1 w-9 h-9 rounded-full bg-[#1A1A1A] text-[#E5C200] border-0 flex items-center justify-center cursor-pointer hover:bg-[#E5C200] hover:text-black transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div
        data-lenis-prevent
        className="flex-1 overflow-auto flex justify-center p-4 sm:p-8"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <div
          className="my-auto shrink-0"
          style={{
            width: zoom === 1 ? 'auto' : `${Math.round(zoom * 78)}vw`,
            maxWidth: zoom === 1 ? '100%' : 'none',
          }}
        >
          <img
            src={item.fullImage || item.image}
            alt={item.alt || item.title}
            onClick={() => setZoomIdx((z) => (z + 1) % ZOOM_STEPS.length)}
            className="block mx-auto bg-white rounded-[16px]"
            style={{
              width: zoom === 1 ? 'auto' : '100%',
              height: 'auto',
              maxWidth: zoom === 1 ? '100%' : 'none',
              maxHeight: zoom === 1 ? 'calc(100vh - 190px)' : 'none',
              cursor: zoomIdx === 2 ? 'zoom-out' : 'zoom-in',
            }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between px-5 py-3.5 rounded-[18px] bg-[#F5F1EC] text-[#1A1A1A]">
        <span className="font-viv-serif text-xl sm:text-2xl truncate pr-4">{item.title}</span>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            aria-label="Previous clipping"
            className="w-10 h-10 rounded-full border border-black/20 bg-white text-[#1A1A1A] flex items-center justify-center cursor-pointer hover:bg-[#1A1A1A] hover:text-[#E5C200] transition-colors"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => onNavigate(1)}
            aria-label="Next clipping"
            className="w-10 h-10 rounded-full border border-black/20 bg-white text-[#1A1A1A] flex items-center justify-center cursor-pointer hover:bg-[#1A1A1A] hover:text-[#E5C200] transition-colors"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Interactive front broadsheet plate with live circular 2.35x optical magnifying loupe!
const LoupeCard = ({ item, onOpen, prefersReducedMotion }) => {
  const [loupe, setLoupe] = useState({ active: false, x: 0, y: 0, bx: 50, by: 50 });

  const handleMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const bx = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const by = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setLoupe({ active: true, x, y, bx, by });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setLoupe((l) => ({ ...l, active: false }))}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      aria-label={`Inspect ${item.outlet} clipping: ${item.title}`}
      className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-[22px] p-3 sm:p-4 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C200]"
    >
      <img
        src={item.image}
        alt={item.alt || item.title}
        className="max-w-full max-h-full w-auto h-auto object-contain block pointer-events-none rounded-[10px]"
        loading="lazy"
      />

      {/* SURPRISE: Real optical circular magnifying lens tracks cursor across the print scan */}
      {loupe.active && (
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute rounded-full border-2 border-[#1A1A1A] bg-[#F5F2EB] z-40"
          style={{
            width: `${LOUPE_SIZE}px`,
            height: `${LOUPE_SIZE}px`,
            left: `${loupe.x - LOUPE_SIZE / 2}px`,
            top: `${loupe.y - LOUPE_SIZE / 2}px`,
            backgroundImage: `url("${item.fullImage || item.image}")`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${LOUPE_ZOOM * 100}%`,
            backgroundPosition: `${loupe.bx}% ${loupe.by}%`,
            boxShadow: '0 18px 42px rgba(0, 0, 0, 0.42), 0 0 0 3px #E5C200',
          }}
        />
      )}

      {/* Pill hover cue */}
      <span
        className={`absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#1A1A1A] text-[#E5C200] px-4 py-2 font-viv-sans text-[12px] font-semibold transition-all duration-300 shadow-lg ${
          loupe.active ? 'opacity-0 translate-y-1' : 'opacity-100'
        }`}
      >
        <ZoomIn size={13} strokeWidth={1.8} />
        <span className="lg:hidden">Tap to Inspect</span>
        <span className="hidden lg:inline">Hover to Magnify · Click</span>
      </span>
    </div>
  );
};

const Achievements = () => {
  const prefersReducedMotion = useReducedMotion();
  const [items, setItems] = useState(achievements);
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    let isMounted = true;
    getMilestones(achievements).then((res) => {
      if (isMounted && Array.isArray(res) && res.length > 0) {
        setItems(
          res.map((it, idx) => {
            const fallback = achievements[idx % achievements.length];
            return {
              ...it,
              num: it.num || String(idx + 1).padStart(2, '0'),
              outlet: it.outlet || it.tag || fallback.outlet,
              date: it.date || fallback.date,
              excerpt: it.excerpt || fallback.excerpt,
              alt: it.alt || `${it.tag || fallback.outlet} coverage: ${it.title}`,
              image: it.image?.includes('WA0039')
                ? '/assets/achievements/express-feathers.webp'
                : it.image?.includes('WA0041')
                ? '/assets/achievements/bangalore-times-200.webp'
                : it.image,
              fullImage: it.fullImage?.includes('WA0039')
                ? '/assets/achievements/express-feathers.webp'
                : it.fullImage?.includes('WA0041')
                ? '/assets/achievements/bangalore-times-200.webp'
                : it.fullImage || it.image,
            };
          })
        );
      }
    });
    return () => { isMounted = false; };
  }, []);

  const navLightbox = useCallback(
    (delta) => {
      setLightboxIdx((c) => (c === null ? c : (c + delta + items.length) % items.length));
    },
    [items.length]
  );

  const cycle = (delta) => {
    setActiveIdx((i) => (i + delta + items.length) % items.length);
  };

  const current = items[activeIdx] || items[0];

  return (
    <section
      id="milestones"
      aria-labelledby="press-vault-heading"
      className="bg-section relative w-full overflow-hidden text-white"
      style={{
        backgroundColor: '#11100E',
        color: '#F5F1EC',
        padding: 'clamp(80px, 11vh, 144px) 0 clamp(84px, 11vh, 144px)',
      }}
    >
      {/* Subtle rounded organic yellow glow aura echoing spotty warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #E5C200 0%, transparent 70%)' }}
      />

      <div className="relative z-10 w-full px-4 sm:px-7 lg:px-10">
        {/* Hero-Scale Split Masthead + Frosted Navbar-Style Outlet Dock */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 sm:pb-12 border-b border-white/15">
          <div>
            <h2
              id="press-vault-heading"
              className="m-0 flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 select-none"
            >
              <span
                className="font-poster text-white leading-[0.8]"
                style={{ fontSize: 'clamp(4.2rem, 10.6vw, 9.8rem)' }}
              >
                IN THE
              </span>
              <span
                className="font-viv-it text-[#E5C200] leading-[0.78]"
                style={{ fontSize: 'clamp(4.6rem, 11.4vw, 10.6rem)', letterSpacing: '-0.025em' }}
              >
                Press
              </span>
            </h2>
            <p className="font-viv-sans text-[15px] sm:text-[16px] leading-[1.6] text-white/70 m-0 mt-5 max-w-[560px]">
              Twenty-five years of live acoustic percussion documented by The Hindu, Bangalore Times,
              Vijay Karnataka, and The New Indian Express.
            </p>
          </div>

          {/* Navbar-style Rounded Outlet Pill Switcher */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-[20px] border border-white/15 max-w-fit"
            style={{ backgroundColor: 'rgba(245, 241, 236, 0.94)' }}
          >
            {items.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={`pill-${item._id || idx}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="relative px-3.5 py-2 rounded-[14px] border-0 bg-transparent cursor-pointer font-viv-sans text-[12px] sm:text-[13px] font-semibold transition-colors whitespace-nowrap"
                  style={{ color: isActive ? '#E5C200' : '#1A1A1A' }}
                  data-cursor-hover
                >
                  {isActive && (
                    <motion.span
                      layoutId="pressNavPill"
                      transition={{ duration: 0.35, ease: EASE_VAULT }}
                      className="absolute inset-0 rounded-[14px] bg-[#1A1A1A]"
                    />
                  )}
                  <span className="relative z-10">{item.num}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Centerpiece: Rounded Fanned Archival Deck (with live Loupe!) + Rounded Cream Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center py-14 sm:py-20">
          {/* LEFT: Rounded Fanned Newspaper Deck */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <div className="relative w-full max-w-[540px] sm:max-w-[620px] h-[390px] sm:h-[520px] lg:h-[560px] flex items-center justify-center">
              {items.map((item, idx) => {
                const pose = getDeckPose(idx - activeIdx, items.length);
                const isFront = idx === activeIdx;
                return (
                  <motion.div
                    key={item._id || idx}
                    initial={false}
                    animate={
                      prefersReducedMotion
                        ? { opacity: isFront ? 1 : 0, zIndex: pose.zIndex }
                        : {
                            x: pose.x,
                            y: pose.y,
                            rotate: pose.rotate,
                            scale: pose.scale,
                            opacity: pose.opacity,
                            zIndex: pose.zIndex,
                          }
                    }
                    transition={{ duration: 0.6, ease: EASE_VAULT }}
                    style={{
                      position: 'absolute',
                      width: 'min(82%, 450px)',
                      height: 'min(92%, 520px)',
                      backgroundColor: '#F5F1EC',
                      borderRadius: '26px',
                      border: isFront
                        ? '1px solid rgba(229, 194, 0, 0.55)'
                        : '1px solid rgba(255, 255, 255, 0.14)',
                      boxShadow: isFront
                        ? '0 32px 80px rgba(0, 0, 0, 0.65)'
                        : '0 22px 50px rgba(0, 0, 0, 0.48)',
                    }}
                    className="overflow-hidden"
                  >
                    {isFront ? (
                      <LoupeCard
                        item={item}
                        onOpen={() => setLightboxIdx(idx)}
                        prefersReducedMotion={prefersReducedMotion}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`Bring ${item.outlet} clipping to front`}
                        className="w-full h-full bg-transparent border-0 p-3 sm:p-4 cursor-pointer flex items-center justify-center"
                        data-cursor-hover
                      >
                        <img
                          src={item.image}
                          alt={item.alt || item.title}
                          loading="lazy"
                          className="max-w-full max-h-full w-auto h-auto object-contain block pointer-events-none rounded-[10px]"
                        />
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Rounded Navbar-Style Cream Story Card */}
          <div className="lg:col-span-5">
            <div
              className="rounded-[28px] p-7 sm:p-10 text-[#1A1A1A] border border-black/10"
              style={{
                backgroundColor: '#F5F1EC',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.35)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.article
                  key={current._id || activeIdx}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.36, ease: EASE_VAULT }}
                  className="flex flex-col gap-5 min-h-[250px]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E5C200] text-[#1A1A1A] px-3.5 py-1 font-viv-sans text-[12px] font-bold uppercase tracking-[0.08em]">
                      {current.outlet}
                    </span>
                    <span className="font-mono text-[12px] font-medium text-black/55 tabular-nums">
                      {current.date} · {current.num}/06
                    </span>
                  </div>

                  <h3
                    className="font-viv-serif m-0 text-[#1A1A1A] leading-[1.02]"
                    style={{ fontSize: 'clamp(30px, 3vw, 44px)' }}
                  >
                    {current.title}
                  </h3>

                  <p className="font-viv-sans text-[15px] sm:text-[16px] leading-[1.6] text-[#1A1A1A]/75 m-0">
                    {current.excerpt}
                  </p>

                  <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-black/10">
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(activeIdx)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] text-white border-0 px-6 py-3 cursor-pointer font-viv-sans text-[13px] font-semibold hover:bg-[#E5C200] hover:text-[#1A1A1A] transition-colors duration-300"
                      data-cursor-hover
                    >
                      <ZoomIn size={14} strokeWidth={1.8} />
                      <span>Read Full Clipping</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => cycle(-1)}
                        aria-label="Previous press feature"
                        className="w-11 h-11 rounded-full border border-black/20 bg-white text-[#1A1A1A] flex items-center justify-center cursor-pointer hover:bg-[#1A1A1A] hover:text-[#E5C200] transition-colors"
                        data-cursor-hover
                      >
                        <ArrowLeft size={16} strokeWidth={1.7} />
                      </button>
                      <button
                        type="button"
                        onClick={() => cycle(1)}
                        aria-label="Next press feature"
                        className="w-11 h-11 rounded-full border border-black/20 bg-white text-[#1A1A1A] flex items-center justify-center cursor-pointer hover:bg-[#1A1A1A] hover:text-[#E5C200] transition-colors"
                        data-cursor-hover
                      >
                        <ArrowRight size={16} strokeWidth={1.7} />
                      </button>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Rounded Booking & SEO Funnel Pill Banner */}
        <div
          className="rounded-[26px] px-6 sm:px-10 py-7 sm:py-8 border border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          style={{ backgroundColor: '#1B1916' }}
        >
          <div>
            <h3
              className="font-viv-serif m-0 text-white"
              style={{ fontSize: 'clamp(28px, 2.8vw, 40px)', lineHeight: 1.05 }}
            >
              Trusted for <span className="font-viv-it text-[#E5C200]">5,000+</span> live events across India &amp; worldwide.
            </h3>
            <p className="font-viv-sans text-[14px] text-white/65 m-0 mt-1.5">
              Corporate galas, luxury weddings, music festivals &amp; interactive drum circles — replies within 24 hours.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E5C200] text-[#11100E] px-8 py-4 font-viv-sans text-[14px] font-bold hover:bg-white transition-colors duration-300 shrink-0 w-fit"
            data-cursor-hover
          >
            <span>Book Beat Gurus</span>
            <ArrowUpRight size={16} strokeWidth={1.9} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {lightboxIdx !== null && (
          <PressLightbox
            items={items}
            activeIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onNavigate={navLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;
