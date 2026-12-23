import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 7 verified Beat Gurus plates arranged as a visual acoustic waveform
// (heights & vertical offsets mirror syncopated percussion hits — 0px sharp ViV plates)
const PLATES = [
  {
    id: 'festivals',
    num: '01',
    title: 'Music Festivals',
    meta: 'Mainstage Live',
    src: '/images/gallery/3ea36c7c-be3.webp',
    swatch: '#AFCDD0',
    href: '#services',
    heightClass: 'h-[260px] xl:h-[310px]',
    scrollY: -95,
    lag: 0.55,
  },
  {
    id: 'djembe',
    num: '02',
    title: 'Djembe Ensemble',
    meta: 'West African Core',
    src: '/images/drum.webp',
    swatch: '#D3C4AD',
    href: '#instruments',
    heightClass: 'h-[195px] xl:h-[235px]',
    scrollY: 38,
    lag: 0.72,
  },
  {
    id: 'flute-fusion',
    num: '03',
    title: 'Flute Fusion',
    meta: '45–90 min · 6–8 Artists',
    src: '/images/gallery/f2f6f379-b6e.webp',
    swatch: '#D3B6AA',
    slug: 'flute-fusion',
    heightClass: 'h-[340px] xl:h-[405px]',
    scrollY: -135,
    lag: 0.25,
  },
  {
    id: 'dj-perc',
    num: '04',
    title: 'DJ × Percussion',
    meta: '60–120 min · Dancefloor',
    src: '/images/gallery/bc28a5e8-d18.webp',
    swatch: '#CE8EAC',
    slug: 'dj-x-percussion',
    heightClass: 'h-[285px] xl:h-[340px]',
    scrollY: 22,
    lag: 0.42,
  },
  {
    id: 'corporate',
    num: '05',
    title: 'Corporate Galas',
    meta: 'Worldwide Bookings',
    src: '/images/gallery/ffaf31f2-1ca.webp',
    swatch: '#B1BDCA',
    href: '#services',
    heightClass: 'h-[210px] xl:h-[250px]',
    scrollY: -78,
    lag: 0.68,
  },
  {
    id: 'drum-circle',
    num: '06',
    title: 'Drum Circle',
    meta: '15–500+ Guests',
    src: '/images/gallery/75bd819e-bcf.webp',
    swatch: '#B4D0A7',
    slug: 'drum-circle',
    heightClass: 'h-[325px] xl:h-[390px]',
    scrollY: -120,
    lag: 0.34,
  },
  {
    id: 'oslo',
    num: '07',
    title: 'Oslo Cultural Night',
    meta: 'International Stage',
    src: '/images/gallery/ce35c80c-66a.webp',
    swatch: '#A8C5D2',
    href: '#milestones',
    heightClass: 'h-[220px] xl:h-[265px]',
    scrollY: 32,
    lag: 0.6,
  },
];

const Hero = ({ navigate }) => {
  const sectionRef = useRef(null);
  const beatRef = useRef(null);
  const gurusRef = useRef(null);
  const metaRef = useRef(null);
  const plateRefs = useRef([]);

  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [activeIdx, setActiveIdx] = useState(2); // Flute Fusion centerpiece default

  const isHovering = hoveredIdx !== null;
  const shownIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;
  const activePlate = PLATES[shownIdx] || PLATES[2];
  const heroBg = isHovering ? PLATES[hoveredIdx].swatch : '#ffffff';

  // Gentle auto-ripple across plates when idle
  useEffect(() => {
    if (isHovering) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PLATES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [isHovering]);

  // Entrance flam clip-path wipes + scroll-linked parting masthead + opposing wave parallax
  useEffect(() => {
    const section = sectionRef.current;
    const beatEl = beatRef.current;
    const gurusEl = gurusRef.current;
    const metaEl = metaRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1-2 drum flam entrance reveals — generous vertical clip margin + clearProps so tall ascenders/descenders NEVER cut!
      if (beatEl) {
        gsap.fromTo(
          beatEl,
          { clipPath: 'inset(-25% 100% -25% 0%)' },
          { clipPath: 'inset(-25% 0% -25% 0%)', duration: 1.25, ease: 'power3.inOut', clearProps: 'clipPath' }
        );
      }
      if (gurusEl) {
        gsap.fromTo(
          gurusEl,
          { clipPath: 'inset(-25% 100% -25% 0%)' },
          { clipPath: 'inset(-25% 0% -25% 0%)', duration: 1.35, delay: 0.14, ease: 'power3.inOut', clearProps: 'clipPath' }
        );
      }
      if (metaEl) {
        gsap.fromTo(
          metaEl,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, delay: 0.75, ease: 'power2.out' }
        );
      }

      // Plates rise sequentially like struck marimba bars
      const validPlates = plateRefs.current.filter(Boolean);
      gsap.fromTo(
        validPlates,
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          delay: 0.25,
          stagger: 0.055,
          ease: 'power3.out',
        }
      );

      // Scroll-linked split masthead + opposing waveform plate parallax (distinct quickTo lags)
      const beatX = beatEl ? gsap.quickTo(beatEl, 'x', { duration: 0.45, ease: 'power3' }) : null;
      const gurusX = gurusEl ? gsap.quickTo(gurusEl, 'x', { duration: 0.55, ease: 'power3' }) : null;
      const plateSetters = plateRefs.current.map((el, i) =>
        el ? gsap.quickTo(el, 'y', { duration: PLATES[i].lag, ease: 'power3' }) : null
      );

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          const p = self.progress;
          if (beatX) beatX(p * -64);
          if (gurusX) gurusX(p * 64);
          plateSetters.forEach((setY, i) => {
            if (setY) setY(p * PLATES[i].scrollY);
          });
        },
      });

      return () => {
        st.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const handlePlateClick = (plate) => {
    if (plate.slug && navigate) {
      navigate(`/shows/${plate.slug}`);
      return;
    }
    if (plate.href) {
      const el = document.querySelector(plate.href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="bg-section relative w-full overflow-hidden flex flex-col justify-between"
      style={{
        minHeight: '100svh',
        backgroundColor: heroBg,
        color: '#000000',
        transition: 'background-color 0.55s ease',
        paddingTop: 'clamp(92px, 11.5vh, 130px)',
        paddingBottom: 'clamp(22px, 3vh, 34px)',
      }}
    >
      {/* Top Row: Syncopated Split Wordmark (BEAT [Bebas] + Gurus [Instrument Serif italic]) + Interactive Logo Seal */}
      <div className="relative z-20 w-full px-4 sm:px-7 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h1 className="m-0 flex flex-wrap items-baseline gap-x-3 sm:gap-x-5 select-none">
            <span
              ref={beatRef}
              className="font-poster inline-block text-black"
              style={{
                fontSize: 'clamp(4.4rem, 12.2vw, 11.8rem)',
                lineHeight: 0.9,
                letterSpacing: '-0.01em',
                willChange: 'transform',
              }}
            >
              BEAT
            </span>
            <span
              ref={gurusRef}
              className="font-viv-it inline-block"
              style={{
                color: '#E5B800',
                WebkitTextStroke: '1.6px #111111',
                paintOrder: 'stroke fill',
                fontSize: 'clamp(4.8rem, 13.2vw, 12.6rem)',
                lineHeight: 1.05,
                paddingTop: '0.08em',
                paddingBottom: '0.12em',
                paddingRight: '0.08em',
                marginTop: '-0.08em',
                marginBottom: '-0.12em',
                letterSpacing: '-0.025em',
                willChange: 'transform',
              }}
            >
              Gurus
            </span>
          </h1>

          {/* Clean Logo & Minimal Editorial Column (zero random dots, zero chunky box) */}
          <div
            ref={metaRef}
            className="flex items-center gap-5 lg:mb-4 self-start lg:self-end"
          >
            <img
              src="/images/logo-cutout.webp"
              alt="Beat Gurus"
              className="w-16 sm:w-[74px] lg:w-[82px] h-auto block shrink-0 select-none"
              loading="eager"
              decoding="async"
            />

            <span aria-hidden="true" className="w-px h-14 bg-black/15 shrink-0" />

            <div className="flex flex-col gap-1.5 font-viv-sans">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-black/50">
                Bangalore · Est. 1999
              </span>
              <p className="m-0 text-[15px] sm:text-[16px] leading-[1.35] text-black max-w-[230px]">
                Pure acoustic percussion, <span className="font-viv-it text-[18px]">zero backing tracks.</span>
              </p>
              <a
                href="#contact"
                className="viv-link viv-link--thin w-fit text-[13px] font-semibold text-black mt-0.5"
                data-cursor-hover
              >
                Book a Show
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Centerpiece: Original 7-Plate Acoustic Rhythm Waveform Strip (Desktop) */}
      <div
        className="hidden md:flex relative z-10 w-full items-center px-[10px] my-auto pt-4 pb-3"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {/* Whisper-quiet 5-line musical stave behind the photography wave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col gap-[22px] z-0"
        >
          {[0, 1, 2, 3, 4].map((line) => (
            <div key={line} className="w-full h-px bg-black/5" />
          ))}
        </div>

        {/* 7 Syncopated Sharp 0px Plates — hover expands width smoothly & floods Hero background */}
        <div className="relative z-10 w-full flex items-center gap-[10px]">
          {PLATES.map((plate, idx) => {
            const isExpanded = hoveredIdx === idx;
            const isLit = shownIdx === idx;
            return (
              <div
                key={plate.id}
                ref={(el) => { plateRefs.current[idx] = el; }}
                style={{
                  flexGrow: isExpanded ? 2.45 : isHovering ? 0.85 : isLit ? 1.32 : 1,
                  flexShrink: 1,
                  flexBasis: 0,
                  transition: 'flex-grow 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                  willChange: 'transform, flex-grow',
                }}
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  setActiveIdx(idx);
                }}
                onFocus={() => {
                  setHoveredIdx(idx);
                  setActiveIdx(idx);
                }}
                onClick={() => handlePlateClick(plate)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePlateClick(plate);
                  }
                }}
                aria-label={`${plate.title} — ${plate.meta}`}
                className="group relative min-w-0 cursor-pointer flex flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-black/40"
                data-cursor-hover
              >
                <div
                  className={`relative w-full overflow-hidden ${plate.heightClass}`}
                  style={{
                    backgroundColor: plate.swatch,
                    borderRadius: 0,
                  }}
                >
                  <img
                    src={plate.src}
                    alt={plate.title}
                    loading="eager"
                    decoding="sync"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    style={{
                      opacity: isHovering && !isExpanded ? 0.72 : 1,
                      transition: 'opacity 0.45s ease, transform 0.7s ease-out',
                    }}
                  />
                </div>

                {/* Quiet plate caption underneath active/hovered hit */}
                <div
                  className="pt-2 flex items-baseline justify-between gap-2 overflow-hidden whitespace-nowrap"
                  style={{
                    opacity: isLit ? 1 : 0.38,
                    transition: 'opacity 0.4s ease',
                  }}
                >
                  <span className="font-viv-sans text-[12px] xl:text-[13px] font-medium text-black truncate">
                    {plate.title}
                  </span>
                  <span className="font-viv-sans text-[11px] font-medium text-black/55 shrink-0 tabular-nums">
                    {plate.num}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile: Live Animated Syncopated 7-Plate Acoustic Waveform Strip */}
      <div className="md:hidden relative z-10 w-full mt-5 mb-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col gap-[18px] z-0"
        >
          {[0, 1, 2, 3, 4].map((line) => (
            <div key={line} className="w-full h-px bg-black/5" />
          ))}
        </div>

        <div className="relative z-10 flex items-center gap-3 overflow-x-auto snap-x snap-mandatory px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PLATES.map((plate, idx) => {
            const isLit = shownIdx === idx;
            const mobileH = [196, 152, 232, 184, 158, 222, 168][idx] || 180;
            return (
              <div
                key={`mob-${plate.id}`}
                onClick={() => {
                  setActiveIdx(idx);
                  handlePlateClick(plate);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                    handlePlateClick(plate);
                  }
                }}
                className="snap-center shrink-0 flex flex-col gap-1.5 cursor-pointer"
                style={{
                  width: isLit ? '186px' : '136px',
                  transform: isLit ? 'translateY(-6px)' : 'translateY(6px)',
                  transition: 'width 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <div
                  className="relative w-full overflow-hidden rounded-[14px]"
                  style={{
                    height: `${mobileH}px`,
                    backgroundColor: plate.swatch,
                    boxShadow: isLit ? '0 14px 30px rgba(0,0,0,0.16)' : 'none',
                  }}
                >
                  <img
                    src={plate.src}
                    alt={plate.title}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover block"
                    style={{
                      opacity: isLit ? 1 : 0.78,
                      transform: isLit ? 'scale(1.04)' : 'scale(1)',
                      transition: 'opacity 0.4s ease, transform 0.6s ease',
                    }}
                  />
                </div>
                <div
                  className="flex items-baseline justify-between gap-2 px-0.5"
                  style={{ opacity: isLit ? 1 : 0.5, transition: 'opacity 0.35s ease' }}
                >
                  <span className="font-viv-sans text-[12px] font-medium text-black truncate">
                    {plate.title}
                  </span>
                  <span className="font-viv-sans text-[10.5px] text-black/55 tabular-nums shrink-0">
                    {plate.num}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Quiet Status / Active Set Strip — keeps complete Hero self-contained in 100svh */}
      <div className="relative z-20 w-full px-4 sm:px-7 lg:px-10 pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 font-viv-sans text-[13px] font-medium">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-black/50 tabular-nums">{activePlate.num} / 07</span>
          <span className="text-black truncate">
            {activePlate.title} — <span className="font-viv-it text-[15px]">{activePlate.meta}</span>
          </span>
        </div>

        <div className="flex items-center gap-6 text-black/65">
          <span className="hidden sm:inline">Est. 1999 · 5,000+ Live Stages · Zero Backing Tracks</span>
          <button
            type="button"
            onClick={() => handlePlateClick(activePlate)}
            className="viv-link viv-link--thin bg-transparent border-0 p-0 cursor-pointer text-black text-[13px] font-medium"
          >
            {activePlate.slug ? 'View Show' : 'Explore'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
