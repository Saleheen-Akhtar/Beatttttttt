import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { FaArrowLeft, FaArrowRight, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import { Plus } from 'lucide-react';
import { stageMoments, stageMomentMap } from '../data/stageData';
import { showTypeMap } from '../data/showData';
import { ScrollProgressRail, VelocityMarquee } from '../components/ScrollMotion';
import SiteFooter from '../components/SiteFooter';

const TAPE_COLORS = ['#FFD400', '#FF6B1A', '#C8FF2E', '#54C7FC', '#B80F3E', '#9C6BFF'];
const CARD_TILTS = [-2.6, 2.2, -1.8, 2.8, -2.1, 1.9];

const StageDetailPage = ({ slug, navigate }) => {
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setOpenFaq(0);
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('viv-footer-active');
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('viv-footer-active');
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx]);

  const momentIndex = useMemo(
    () => stageMoments.findIndex((item) => item.slug === slug),
    [slug]
  );
  const moment =
    stageMomentMap[slug] || (momentIndex >= 0 ? stageMoments[momentIndex] : null);
  const safeIndex = momentIndex >= 0 ? momentIndex : 0;
  const nextMoment =
    stageMoments.length > 1
      ? stageMoments[(safeIndex + 1) % stageMoments.length]
      : null;

  const relatedShow = moment?.relatedShowSlug
    ? showTypeMap[moment.relatedShowSlug]
    : null;

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 110, damping: 28 });
  const heroTextY = useTransform(smoothHero, [0, 1], [0, -32]);
  const heroCardY = useTransform(smoothHero, [0, 1], [0, 44]);
  const heroCardRotate = useTransform(smoothHero, [0, 1], [2.4, -1.5]);

  if (!moment) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-[var(--bg-sand)] px-6">
        <div className="text-center max-w-md">
          <h1 className="font-main font-bold uppercase text-4xl mb-4">Stage Not Found</h1>
          <p className="font-main text-[var(--text-grey)] mb-8">
            We could not find this stage story. Return to the home page to explore all live moments.
          </p>
          <a className="btn-dark" href="/">
            Back Home <FaArrowRight size={12} />
          </a>
        </div>
      </section>
    );
  }

  const bookingTarget = moment.bookingEvent || moment.relatedShowTitle || moment.title;
  const contactUrl = `/?event=${encodeURIComponent(bookingTarget)}#contact`;

  const navigatePath = (event, targetPath) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.defaultPrevented
    ) {
      return;
    }
    event.preventDefault();
    if (navigate) {
      navigate(targetPath);
    } else {
      window.history.pushState({}, '', targetPath);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.dispatchEvent(new Event('urlchange'));
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  const handleContactClick = (event) => {
    if (typeof window === 'undefined') return;
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.defaultPrevented
    ) {
      return;
    }

    event.preventDefault();

    const newUrl = new URL(window.location.href);
    newUrl.pathname = '/';
    newUrl.searchParams.set('event', bookingTarget);
    newUrl.hash = '#contact';
    window.history.pushState({}, '', newUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.dispatchEvent(new Event('urlchange'));

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const contactSection = document.getElementById('contact');
          if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        }, 120);
      });
    });
  };

  const hasHighlights = Array.isArray(moment.highlights) && moment.highlights.length > 0;
  const hasGallery = Array.isArray(moment.gallery) && moment.gallery.length > 0;

  const faqs =
    Array.isArray(moment.faqs) && moment.faqs.length > 0
      ? moment.faqs
      : Array.isArray(relatedShow?.faqs) && relatedShow.faqs.length > 0
      ? relatedShow.faqs
      : [
          {
            question: `Can Beat Gurus customize a ${moment.title} set for our venue?`,
            answer: `Yes. We adapt lineup (${moment.lineup}), duration (${moment.duration}), and stage setup to match your space and audience.`,
          },
          {
            question: 'Do you perform completely live with no backing tracks?',
            answer:
              'Yes. Every Beat Gurus performance is 100% live acoustic percussion — unplugged for intimate rooms or mic’d for large stages.',
          },
        ];
  const hasFaqs = faqs.length > 0;

  const tickerWords = [
    moment.title,
    moment.duration || '45–90 Minutes',
    '100% Live Percussion',
    'Zero Backing Tracks',
    'Born in Bangalore',
  ];

  return (
    <main id="main-content" className="relative w-full overflow-x-clip bg-[var(--bg-sand)]">
      <ScrollProgressRail />

      {/* ── 1. HERO: Warm Sand Editorial Stage (1:1 match to ShowDetailPage) ── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[var(--bg-sand)]"
        style={{
          color: '#1A1A1A',
          paddingTop: 'clamp(112px, 13vw, 150px)',
          paddingBottom: 'clamp(64px, 8vw, 96px)',
        }}
      >
        <div className="container relative z-10">
          {/* Top Breadcrumb Strip */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4"
            style={{ borderBottom: '1px solid rgba(26, 26, 26, 0.14)' }}
          >
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState({}, '', '/#work');
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.requestAnimationFrame(() => {
                  window.requestAnimationFrame(() => {
                    window.setTimeout(() => {
                      document.getElementById('work')?.scrollIntoView({ behavior: 'auto' });
                    }, 80);
                  });
                });
              }}
              className="inline-flex items-center gap-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] px-4 py-2 rounded-full transition-colors hover:bg-black/5"
              style={{
                border: '1px solid rgba(26, 26, 26, 0.25)',
                color: '#1A1A1A',
                textDecoration: 'none',
              }}
              data-cursor-hover
            >
              <FaArrowLeft size={10} /> All Stage Stories
            </a>

            <span
              className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--gold-dark)' }}
            >
              STAGE {String(safeIndex + 1).padStart(2, '0')} /{' '}
              {String(stageMoments.length).padStart(2, '0')} • {moment.category.toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy */}
            <motion.div
              className="lg:col-span-7"
              style={{ y: prefersReducedMotion ? 0 : heroTextY }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className="inline-block font-mono text-[0.68rem] font-bold uppercase tracking-[0.18em] px-3.5 py-1.5 rounded-full mb-5"
                style={{
                  backgroundColor: 'rgba(212, 167, 44, 0.14)',
                  border: '1.5px solid var(--gold)',
                  color: 'var(--gold-dark)',
                }}
              >
                {moment.duration || '45–90 minutes'} • Live Acoustic
              </span>

              <h1
                className="font-main font-bold uppercase m-0 mb-5"
                style={{
                  fontSize: 'clamp(2.8rem, 7vw, 6.2rem)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.02em',
                  color: '#1A1A1A',
                }}
              >
                {moment.title}
              </h1>

              <p
                className="font-main font-normal text-base sm:text-lg md:text-xl leading-relaxed m-0 mb-8 max-w-2xl"
                style={{ color: 'var(--text-grey)' }}
              >
                {moment.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={contactUrl}
                  onClick={handleContactClick}
                  className="btn-dark"
                  style={{ cursor: 'pointer', textDecoration: 'none' }}
                  data-cursor-hover
                >
                  <span>Book {moment.title}</span>
                  <FaArrowRight size={12} />
                </a>

                {relatedShow?.mediaLink ? (
                  <a
                    href={relatedShow.mediaLink}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-outline"
                    style={{ textDecoration: 'none' }}
                    data-cursor-hover
                  >
                    <span>Media Folder</span>
                    <FaExternalLinkAlt size={11} />
                  </a>
                ) : (
                  moment.relatedShowSlug && (
                    <a
                      href={`/shows/${moment.relatedShowSlug}`}
                      onClick={(e) => navigatePath(e, `/shows/${moment.relatedShowSlug}`)}
                      className="btn-outline"
                      style={{ textDecoration: 'none' }}
                      data-cursor-hover
                    >
                      <span>{moment.relatedShowTitle}</span>
                      <FaArrowRight size={11} />
                    </a>
                  )
                )}
              </div>
            </motion.div>

            {/* Right Hero Taped Polaroid Frame */}
            <motion.div
              className="lg:col-span-5 relative flex justify-center lg:justify-end"
              style={{
                y: prefersReducedMotion ? 0 : heroCardY,
                rotate: prefersReducedMotion ? 0 : heroCardRotate,
              }}
              initial={{ opacity: 0, scale: 0.92, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 2.4 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              <div className="relative w-full max-w-[400px]">
                <span
                  aria-hidden="true"
                  className="bg-tape-strip pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-6 z-20 -rotate-2"
                  style={{ backgroundColor: '#FFD400' }}
                />

                <div className="bg-polaroid-card rounded-[28px] overflow-hidden">
                  <div className="aspect-[4/4] w-full overflow-hidden bg-[#121212]">
                    <img
                      src={moment.img}
                      alt={moment.title}
                      loading="eager"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: moment.objectPosition || 'center' }}
                    />
                  </div>
                  <div className="px-5 py-4 flex items-center justify-between gap-2">
                    <span className="font-hand text-xl font-bold text-[#14110E] truncate">
                      {moment.title} — live
                    </span>
                    <span className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#6D001A] shrink-0">
                      100% Acoustic
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. SCROLL-VELOCITY TICKER BAND ── */}
      <div
        className="w-full overflow-hidden py-4"
        style={{
          borderTop: '1.5px solid rgba(26, 26, 26, 0.16)',
          borderBottom: '1.5px solid rgba(26, 26, 26, 0.16)',
          backgroundColor: '#F5F1EC',
        }}
      >
        <VelocityMarquee baseVelocity={-1.6}>
          {tickerWords.map((w, i) => (
            <span
              key={`${w}-${i}`}
              className="font-main font-bold uppercase text-lg sm:text-2xl tracking-wider px-8 inline-flex items-center gap-8 text-[#1A1A1A]"
            >
              {w}
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4A72C] shrink-0" />
            </span>
          ))}
        </VelocityMarquee>
      </div>

      {/* ── 3. OVERVIEW + HIGHLIGHTS + KRAFT CARDBOARD SPEC CARD ── */}
      <section className="section relative bg-[var(--bg-sand)]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
            {/* Left: Editorial Overview + Highlights Ledger */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
              >
                <span
                  className="block font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] mb-3"
                  style={{ color: 'var(--gold-dark)' }}
                >
                  About This Experience
                </span>
                <h2
                  style={{
                    margin: '0 0 22px',
                    fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
                    lineHeight: 0.92,
                  }}
                >
                  THE <span style={{ color: 'var(--gold)' }}>FLOW</span>
                </h2>
                {moment.story && (
                  <p className="font-main font-normal text-base sm:text-lg leading-[1.8] text-[var(--text-dark)]/85 m-0 mb-10 max-w-2xl">
                    {moment.story}
                  </p>
                )}
              </motion.div>

              {hasHighlights && (
                <div className="mt-8">
                  <span
                    className="block font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] mb-4"
                    style={{ color: 'var(--gold-dark)' }}
                  >
                    Stage Highlights
                  </span>
                  <div style={{ borderTop: '1.5px solid rgba(26, 26, 26, 0.2)' }}>
                    {moment.highlights.map((highlight, index) => (
                      <motion.div
                        key={`${highlight}-${index}`}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.45, delay: index * 0.06 }}
                        className="py-5 flex items-start gap-5"
                        style={{ borderBottom: '1px solid rgba(26, 26, 26, 0.14)' }}
                      >
                        <span
                          className="font-mono text-xs font-bold tracking-[0.16em] pt-1 shrink-0"
                          style={{ color: '#6D001A' }}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <p className="font-main font-semibold text-base sm:text-lg text-[var(--text-dark)] leading-snug m-0">
                          {highlight}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Playful Yellow Sticky Note Callout */}
              <motion.div
                initial={{ opacity: 0, rotate: -4, y: 20 }}
                whileInView={{ opacity: 1, rotate: -2, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="bg-sticky-note inline-block mt-12 p-5 sm:p-6 rounded-sm max-w-sm border border-black/15"
              >
                <span className="block w-11 h-3 bg-[#262626] mx-auto -mt-7 mb-3 rounded-sm shadow-md" />
                <p className="font-hand text-xl font-bold leading-snug m-0 text-[#14110E]">
                  Custom lineup, custom duration, zero laptops — built around your crowd!
                </p>
              </motion.div>
            </div>

            {/* Right: Sticky Kraft Cardboard Dispatch Spec Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <motion.div
                initial={{ opacity: 0, y: 28, rotate: 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: -1.4 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="bg-kraft-card relative rounded-2xl p-7 sm:p-10 text-[#1E140B] border-2 border-[#7A5428]"
              >
                <span
                  aria-hidden="true"
                  className="bg-tape-strip absolute -top-3.5 left-10 w-24 h-6 -rotate-3"
                  style={{ backgroundColor: 'rgba(255, 212, 0, 0.85)' }}
                />

                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] opacity-80">
                    STAGE SHEET • NO. {String(safeIndex + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: '#1E140B', color: '#FFD400' }}
                  >
                    Live
                  </span>
                </div>

                <h3
                  className="font-main font-bold uppercase leading-[0.95] m-0 text-[#1E140B]"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}
                >
                  Quick Specs
                </h3>

                <div
                  className="w-full my-5"
                  style={{ borderTop: '2px dotted rgba(30,20,11,0.38)' }}
                />

                <dl className="space-y-5 m-0">
                  <div>
                    <dt className="font-mono text-[0.64rem] font-bold uppercase tracking-[0.16em] opacity-70 mb-1">
                      Duration
                    </dt>
                    <dd className="font-main font-bold text-lg m-0 text-[#1E140B]">
                      {moment.duration || '45–90 minutes'}
                    </dd>
                  </div>

                  <div style={{ borderTop: '1px solid rgba(30,20,11,0.16)', paddingTop: '14px' }}>
                    <dt className="font-mono text-[0.64rem] font-bold uppercase tracking-[0.16em] opacity-70 mb-1">
                      Ideal For
                    </dt>
                    <dd className="font-main font-semibold text-base leading-snug m-0 text-[#1E140B]">
                      {moment.crowdRange || moment.location}
                    </dd>
                  </div>

                  <div style={{ borderTop: '1px solid rgba(30,20,11,0.16)', paddingTop: '14px' }}>
                    <dt className="font-mono text-[0.64rem] font-bold uppercase tracking-[0.16em] opacity-70 mb-1">
                      Format
                    </dt>
                    <dd className="font-main font-bold text-base m-0 text-[#1E140B]">
                      {moment.dateLabel || moment.lineup}
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={contactUrl}
                    onClick={handleContactClick}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-main font-bold uppercase text-xs sm:text-sm tracking-[0.12em] transition-transform hover:-translate-y-0.5 shadow-lg"
                    style={{
                      backgroundColor: '#1E140B',
                      color: '#FFD400',
                      textDecoration: 'none',
                      cursor: 'pointer',
                    }}
                    data-cursor-hover
                  >
                    <span>Submit Enquiry</span>
                    <FaArrowRight size={11} />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. TAPED POLAROID GALLERY WALL (Dark Charcoal Band) ── */}
      {hasGallery && (
        <section
          className="relative overflow-hidden"
          style={{
            backgroundColor: '#1A1A1A',
            color: '#F5F1EC',
            paddingTop: 'clamp(90px, 11vw, 136px)',
            paddingBottom: 'clamp(96px, 12vw, 146px)',
          }}
        >
          {/* Top curved bite */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-1 leading-none z-[2]"
          >
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              className="block w-full h-10 sm:h-14 md:h-16"
            >
              <path d="M0,0 L1440,0 L1440,14 C1090,82 350,82 0,14 Z" fill="#F5F1EC" />
            </svg>
          </div>

          <div className="container relative z-10 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <h2 style={{ margin: 0, color: '#F5F1EC' }}>
                LIVE <span style={{ color: 'var(--gold)' }}>GALLERY</span>
              </h2>
              <p className="font-hand text-xl sm:text-2xl m-0" style={{ color: '#FFD400' }}>
                click any frame to zoom! ⤵
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {moment.gallery.map((image, index) => {
                const tapeColor = TAPE_COLORS[index % TAPE_COLORS.length];
                const tilt = prefersReducedMotion ? 0 : CARD_TILTS[index % CARD_TILTS.length];
                const framePos = moment.frames?.[index]?.objectPosition || 'center';
                return (
                  <motion.button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setLightboxIdx(index)}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 28, rotate: tilt * 1.4 }
                    }
                    whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                    viewport={{ once: true, margin: '-40px' }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { rotate: 0, scale: 1.04, y: -6, transition: { duration: 0.24 } }
                    }
                    className="group relative w-full text-left bg-transparent border-0 p-0 cursor-pointer"
                    data-cursor-hover
                  >
                    <span
                      aria-hidden="true"
                      className="bg-tape-strip pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 z-20"
                      style={{
                        backgroundColor: tapeColor,
                        transform: `translateX(-50%) rotate(${index % 2 === 0 ? -3 : 3}deg)`,
                      }}
                    />
                    <div className="bg-polaroid-card rounded-[26px] overflow-hidden">
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#121212]">
                        <img
                          src={image}
                          alt={`${moment.title} gallery ${index + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          style={{ objectPosition: framePos }}
                        />
                      </div>
                      <div className="px-4 py-3.5 flex items-center justify-between">
                        <span className="font-hand text-lg font-bold text-[#14110E]">
                          Frame {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-black/55">
                          {moment.title}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Bottom curved bite */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-1 leading-none z-[2]"
          >
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              className="block w-full h-10 sm:h-14 md:h-16"
            >
              <path d="M0,80 L0,36 C360,0 1080,8 1440,54 L1440,80 Z" fill={hasFaqs ? '#FFFFFF' : '#F5F1EC'} />
            </svg>
          </div>
        </section>
      )}

      {/* ── 5. INFO / FAQs (Exact match to Homepage FAQ.jsx) ── */}
      {hasFaqs && (
        <section
          className="bg-section relative w-full overflow-hidden bg-white text-black"
          style={{
            backgroundColor: '#ffffff',
            color: '#000000',
            padding: 'clamp(72px, 12vh, 140px) 10px',
          }}
        >
          <div className="w-full px-2 sm:px-5 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <h2
                className="font-viv-serif m-0 text-black"
                style={{ fontSize: 'clamp(36px, 4.4vw, 64px)', lineHeight: '100%' }}
              >
                Info
              </h2>
            </div>

            <div className="lg:col-span-8 border-t border-black/15">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={`${item.question}-${idx}`} className="border-b border-black/15">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="group w-full py-6 bg-transparent border-0 flex items-center justify-between gap-6 text-left cursor-pointer"
                      data-cursor-hover
                    >
                      <span className="font-viv-sans text-[20px] sm:text-[24px] font-normal text-black leading-snug">
                        {item.question}
                      </span>
                      <Plus
                        size={20}
                        strokeWidth={1.3}
                        className="shrink-0 transition-transform duration-500 text-black"
                        style={{
                          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        }}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="font-viv-sans text-[16px] leading-relaxed text-[#5f5f5f] pb-6 max-w-[640px] m-0">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── 6. CLOSING BOOKING CTA + NEXT STAGE STORY (Warm Sand — exact ShowDetailPage match) ── */}
      <section
        id="book-cta"
        className="section bg-[var(--bg-sand)]"
        style={{ borderTop: '1.5px solid rgba(26, 26, 26, 0.14)' }}
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Clean Warm Editorial Booking Block */}
            <div
              className="lg:col-span-7 rounded-[28px] p-8 sm:p-12 flex flex-col justify-between relative"
              style={{
                backgroundColor: '#FFFCF7',
                border: '1.5px solid rgba(26, 26, 26, 0.14)',
                boxShadow: '0 22px 55px -24px rgba(26, 26, 26, 0.16)',
              }}
            >
              <div>
                <span
                  className="inline-block font-mono text-[0.68rem] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-full mb-5"
                  style={{
                    border: '1.5px solid var(--gold)',
                    color: 'var(--gold-dark)',
                  }}
                >
                  Booking Open • Custom Lineups
                </span>
                <h2
                  className="font-main font-bold uppercase m-0 mb-4"
                  style={{
                    fontSize: 'clamp(2.1rem, 4.4vw, 3.6rem)',
                    lineHeight: 0.94,
                    color: '#1A1A1A',
                  }}
                >
                  Ready to book{' '}
                  <span style={{ color: 'var(--gold)' }}>{moment.title}?</span>
                </h2>
                <p
                  className="font-main font-normal text-base sm:text-lg leading-relaxed max-w-lg m-0 mb-8"
                  style={{ color: 'var(--text-grey)' }}
                >
                  Share your event date, venue, and audience size. We&apos;ll propose the exact
                  lineup, percussion flow, and stage plan.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={contactUrl}
                  onClick={handleContactClick}
                  className="btn-dark"
                  style={{ cursor: 'pointer', textDecoration: 'none' }}
                  data-cursor-hover
                >
                  <span>Submit Enquiry</span>
                  <FaArrowRight size={12} />
                </a>
                <span className="font-hand text-xl" style={{ color: 'var(--text-grey)' }}>
                  24–48 hr reply!
                </span>
              </div>
            </div>

            {/* Right: Next Stage Preview Card */}
            {nextMoment && (
              <a
                href={nextMoment.href}
                onClick={(e) => navigatePath(e, nextMoment.href)}
                className="group lg:col-span-5 relative rounded-[28px] overflow-hidden flex flex-col justify-end min-h-[300px] p-8"
                style={{
                  textDecoration: 'none',
                  border: '1.5px solid rgba(26, 26, 26, 0.14)',
                  boxShadow: '0 22px 55px -24px rgba(26, 26, 26, 0.28)',
                }}
                data-cursor-hover
              >
                <img
                  src={nextMoment.img}
                  alt={nextMoment.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: nextMoment.objectPosition || 'center' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.62) 48%, rgba(10,10,10,0.18) 100%)',
                  }}
                />
                <div className="relative z-10">
                  <span
                    className="block font-mono text-[0.68rem] font-bold uppercase tracking-[0.18em] mb-2"
                    style={{ color: '#D4A72C' }}
                  >
                    Next Stage Story →
                  </span>
                  <h3
                    className="font-main font-bold uppercase leading-none m-0 mb-2.5"
                    style={{
                      fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                      color: '#F5F1EC',
                    }}
                  >
                    {nextMoment.title}
                  </h3>
                  <p
                    className="font-main font-normal text-sm leading-relaxed m-0 line-clamp-2"
                    style={{ color: 'rgba(245, 241, 236, 0.85)' }}
                  >
                    {nextMoment.excerpt}
                  </p>
                </div>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Full-Bleed Site Footer — identical to Homepage */}
      <SiteFooter navigate={navigate} />

      {/* Gallery Zoom Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && hasGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[9000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close image preview"
              className="absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center border-0 cursor-pointer"
              style={{ backgroundColor: '#FFD400', color: '#14110E' }}
            >
              <FaTimes size={16} />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              src={moment.gallery[lightboxIdx]}
              alt={`${moment.title} enlarged ${lightboxIdx + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[86vh] rounded-2xl border-[3px] border-[#FDFBE8] shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default StageDetailPage;
