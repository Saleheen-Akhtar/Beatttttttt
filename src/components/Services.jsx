import React, { useEffect, useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { getServices } from '../sanity/api';

// Verified Beat Gurus live photography paired to each offering (overridden if Sanity sets an image)
export const services = [
  {
    title: 'Corporate Event',
    desc: 'High-energy performances for galas & launches. We craft custom rhythmic experiences that align with your corporate brand, leaving a lasting impression on stakeholders and employees alike.',
    tag: 'Events',
    image: '/images/live/corporate-gala.webp',
  },
  {
    title: 'Private Wedding',
    desc: 'Traditional rhythms meet modern groove. Elevate your special day with authentic acoustic energy that brings families together on the dance floor.',
    tag: 'Ceremonies',
    image: '/images/live/private-wedding.webp',
  },
  {
    title: 'Music Festival',
    desc: 'Main stage performances worldwide. Our massive stage presence and raw acoustic power are designed to captivate thousands and create unforgettable festival moments.',
    tag: 'Festivals',
    image: '/images/live/music-festival.webp',
  },
  {
    title: 'Drum Workshop',
    desc: 'Interactive hands-on percussion sessions. Perfect for schools, communities, and corporate retreats, teaching rhythm, listening, and collaborative harmony.',
    tag: 'Education',
    image: '/images/live/drum-workshop.webp',
  },
  {
    title: 'Team Building',
    desc: 'Corporate team bonding through rhythm & music. Break down barriers and foster unity as your team learns to play together as a cohesive rhythmic unit.',
    tag: 'Corporate',
    image: '/images/live/team-building.webp',
  },
  {
    title: 'Gather & Groove',
    desc: 'Community drumming circles for all skill levels. A space for expression, connection, and pure joy through shared acoustic rhythms.',
    tag: 'Experience',
    image: '/images/live/drum-circle.webp',
  },
];

const FALLBACK_IMAGES = services.map((s) => s.image);

// Vibrant masking-tape strips & subtle playful angles matching beat-new polaroid wall
const CARD_STYLES = [
  { rotate: -3.2, tapeColor: '#FFD400', tapeRotate: -3 },
  { rotate: 2.6, tapeColor: '#FF6B1A', tapeRotate: 4 },
  { rotate: -2.0, tapeColor: '#C8FF2E', tapeRotate: -2 },
  { rotate: 3.1, tapeColor: '#54C7FC', tapeRotate: 3 },
  { rotate: -2.4, tapeColor: '#B80F3E', tapeRotate: -4 },
  { rotate: 2.1, tapeColor: '#9C6BFF', tapeRotate: 2 },
];

const handleEventLinkClick = (e, eventTitle) => {
  if (typeof window === 'undefined') return;
  if (
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey ||
    e.defaultPrevented
  ) {
    return;
  }

  e.preventDefault();
  const newUrl = new URL(window.location.href);
  if (eventTitle) {
    newUrl.searchParams.set('event', eventTitle);
  }
  newUrl.hash = '#contact';
  window.history.pushState({}, '', newUrl);
  window.dispatchEvent(new Event('urlchange'));

  const contactEl = document.getElementById('contact');
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const Services = () => {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [list, setList] = useState(services);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let isMounted = true;
    getServices(services).then((res) => {
      if (isMounted && Array.isArray(res) && res.length > 0) {
        setList(
          res.map((item, i) => ({
            ...item,
            image: item.image || FALLBACK_IMAGES[i % FALLBACK_IMAGES.length],
          }))
        );
        setActiveIndex((prev) => (prev >= res.length ? 0 : prev));
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 28 });
  const headingX = useTransform(smoothScroll, [0, 1], [-24, 24]);
  const noteY = useTransform(smoothScroll, [0, 1], [24, -24]);
  const kraftY = useTransform(smoothScroll, [0, 1], [32, -18]);

  const activeItem = list[activeIndex] || list[0] || services[0];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        backgroundColor: '#1A1A1A',
        color: '#F5F1EC',
        paddingTop: 'clamp(90px, 11vw, 140px)',
        paddingBottom: 'clamp(96px, 12vw, 150px)',
      }}
    >
      {/* Top asymmetric curved cut from warm sand above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-1 leading-none z-[2]"
      >
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block w-full h-10 sm:h-14 md:h-16">
          <path d="M0,0 L1440,0 L1440,14 C1090,82 350,82 0,14 Z" fill="#0B0B0A" />
        </svg>
      </div>

      <div className="container relative z-10 pt-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <motion.h2
            style={{
              margin: 0,
              color: '#F5F1EC',
              x: prefersReducedMotion ? 0 : headingX,
            }}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            OUR <span style={{ color: 'var(--gold)' }}>OFFERINGS</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-hand text-xl sm:text-2xl m-0"
            style={{ color: '#FFD400' }}
          >
            tap any taped card to read more! ⤵
          </motion.p>
        </div>

        {/* Main Layout: Taped Polaroid Collage + Floating Sticky Note + Kraft Dispatch Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* LEFT: Taped Squircle Polaroid Cards Grid */}
          <div className="lg:col-span-7 relative">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-3.5 sm:gap-x-5 gap-y-6 sm:gap-y-10">
              {list.map((s, idx) => {
                const styleCfg = CARD_STYLES[idx % CARD_STYLES.length];
                const isActive = idx === activeIndex;
                const img = s.image || FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];

                return (
                  <motion.button
                    key={s._id || s.title || idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 28, rotate: styleCfg.rotate * 1.4 }
                    }
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      rotate: prefersReducedMotion ? 0 : isActive ? 0 : styleCfg.rotate,
                    }}
                    viewport={{ once: true, margin: '-40px' }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : {
                            rotate: 0,
                            scale: 1.05,
                            y: -6,
                            zIndex: 30,
                            transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                          }
                    }
                    transition={{
                      duration: 0.5,
                      delay: Math.min(idx * 0.06, 0.28),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`group relative w-full text-left p-0 bg-transparent border-0 cursor-pointer focus:outline-none ${
                      isActive ? 'z-20' : 'z-10'
                    }`}
                    data-cursor-hover
                  >
                    {/* Colored Masking-Tape Strip */}
                    <span
                      aria-hidden="true"
                      className="bg-tape-strip pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 z-20"
                      style={{
                        backgroundColor: styleCfg.tapeColor,
                        transform: `translateX(-50%) rotate(${styleCfg.tapeRotate}deg)`,
                      }}
                    />

                    {/* Cream Squircle Polaroid Frame */}
                    <div
                      className={`bg-polaroid-card rounded-[24px] overflow-hidden transition-all duration-300 ${
                        isActive ? 'is-active' : ''
                      }`}
                    >
                      <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#121212]">
                        <img
                          src={img}
                          alt={s.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <span
                          className="absolute top-2.5 left-2.5 font-mono text-[0.62rem] font-semibold px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: isActive ? '#FFD400' : 'rgba(20, 17, 14, 0.78)',
                            color: isActive ? '#14110E' : '#F5F1EC',
                          }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Warm Ivory Handwritten Caption Strip */}
                      <div className="px-3 py-3 text-center">
                        <p className="font-hand text-[0.98rem] font-bold leading-tight text-[#14110E] m-0 truncate">
                          {s.title}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Floating Yellow Binder-Clipped Sticky Note */}
            <motion.div
              aria-hidden="true"
              style={{
                y: prefersReducedMotion ? 0 : noteY,
                rotate: 4,
              }}
              className="hidden md:block absolute -bottom-10 left-[38%] z-30 w-44 p-4 rounded-sm bg-sticky-note pointer-events-none"
            >
              <span className="block w-10 h-3 bg-[#262626] mx-auto -mt-6 mb-2.5 rounded-sm shadow-md" />
              <p className="font-hand text-[0.95rem] font-bold leading-snug m-0 text-[#14110E]">
                Setlist rule #1:
                <br />
                Zero laptops.
                <br />
                Pure heartbeat.
              </p>
            </motion.div>
          </div>

          {/* RIGHT: Sticky Kraft Cardboard Dispatch Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.div
              style={{
                y: prefersReducedMotion ? 0 : kraftY,
                rotate: prefersReducedMotion ? 0 : -1.4,
              }}
              className="bg-kraft-card relative w-full rounded-2xl p-7 sm:p-10 text-[#1E140B] border-2 border-[#7A5428]"
            >
              {/* Gold masking tape on top-left corner */}
              <span
                aria-hidden="true"
                className="bg-tape-strip absolute -top-3.5 left-10 w-24 h-6 -rotate-3"
                style={{ backgroundColor: 'rgba(255, 212, 0, 0.85)' }}
              />

              {/* Top Dispatch Metadata */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] opacity-80">
                  OFFERING • NO. {String(activeIndex + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
                </span>
                {activeItem.tag && (
                  <span
                    className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: '#1E140B',
                      color: '#FFD400',
                    }}
                  >
                    {activeItem.tag}
                  </span>
                )}
              </div>

              {/* Active Offering Headline + Description */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem._id || activeItem.title || activeIndex}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3
                    className="font-main font-bold uppercase leading-[0.94] tracking-[-0.02em] m-0 text-[#1E140B]"
                    style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.1rem)' }}
                  >
                    {activeItem.title}
                  </h3>

                  <div
                    className="w-full my-5"
                    style={{ borderTop: '2px dotted rgba(30, 20, 11, 0.38)' }}
                  />

                  <p className="font-main font-medium text-base sm:text-[1.04rem] leading-[1.65] m-0 mb-7 text-[#1E140B]/90">
                    {activeItem.desc}
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={`/?event=${encodeURIComponent(activeItem.title)}#contact`}
                      onClick={(e) => handleEventLinkClick(e, activeItem.title)}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-main font-bold uppercase text-xs sm:text-sm tracking-[0.12em] transition-transform hover:-translate-y-0.5 shadow-lg"
                      style={{
                        backgroundColor: '#1E140B',
                        color: '#FFD400',
                        textDecoration: 'none',
                        cursor: 'pointer',
                      }}
                      data-cursor-hover
                    >
                      <span>Discuss Project</span>
                      <FaArrowRight size={11} />
                    </a>

                    <span className="font-hand text-lg text-[#1E140B]/85">
                      100% live drums!
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Quick card-switch dots on bottom edge */}
              <div
                className="mt-7 pt-5 flex items-center gap-2"
                style={{ borderTop: '1px solid rgba(30, 20, 11, 0.16)' }}
              >
                {list.map((s, i) => {
                  const isSel = i === activeIndex;
                  return (
                    <button
                      key={s._id || s.title || i}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Select ${s.title}`}
                      className="border-0 p-0 rounded-full cursor-pointer transition-all duration-200"
                      style={{
                        width: isSel ? '26px' : '8px',
                        height: '8px',
                        backgroundColor: isSel ? '#1E140B' : 'rgba(30, 20, 11, 0.3)',
                      }}
                    />
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom asymmetric curved cut back into warm sand below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-1 leading-none z-[2]"
      >
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block w-full h-10 sm:h-14 md:h-16">
          <path d="M0,80 L0,36 C360,0 1080,8 1440,54 L1440,80 Z" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
};

export default Services;
