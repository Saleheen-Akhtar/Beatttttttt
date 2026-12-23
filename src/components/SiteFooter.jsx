import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { FaInstagram, FaYoutube, FaFacebookF, FaGoogle, FaWhatsapp } from 'react-icons/fa';
import { getSiteSettings } from '../sanity/api';
import { showTypes } from '../data/showData';
import { WHATSAPP_BOOKING_URL } from '../lib/booking';
import VivHoverReveal from './VivHoverReveal';

gsap.registerPlugin(ScrollTrigger);

// Roster items with pastel background flood swatches & cursor-following clip-wipe previews
const FOOTER_ROSTER = [
  { label: 'Flute Fusion', slug: 'flute-fusion', color: '#E8D6CC', img: '/images/gallery/flute-stage.webp' },
  { label: 'Drum Circle', slug: 'drum-circle', color: '#D6E0E8', img: showTypes[1].heroImage },
  { label: 'DJ × Percussion', slug: 'dj-x-percussion', color: '#E8D4DF', img: showTypes[2].heroImage },
  { label: 'Djembe', href: '#arsenal', color: '#E6DBC9', img: '/images/drum.webp' },
  { label: 'Didgeridoo', href: '#arsenal', color: '#D9E5D2', img: '/images/flute.webp' },
  { label: 'Congas', href: '#arsenal', color: '#E5D8D2', img: '/images/gallery/congas.webp' },
  { label: 'Bongos', href: '#arsenal', color: '#D7E1E6', img: '/images/gallery/bongos.webp' },
  { label: 'Kanjira', href: '#arsenal', color: '#E3D5C5', img: '/images/gallery/kanjira.webp' },
  { label: 'Cajon', href: '#arsenal', color: '#ECDFD2', img: '/images/gallery/cajon.webp' },
  { label: 'Flute', href: '#arsenal', color: '#D5E3EA', img: '/images/gallery/flute-stage.webp' },
];

// Fully wired cross-route Explore directory matching every real homepage section ID
const EXPLORE_LINKS = [
  { label: 'Story', hash: '#about', meta: '01' },
  { label: 'Live Sets', hash: '#instruments', meta: '02' },
  { label: 'Offerings', hash: '#services', meta: '03' },
  { label: 'Instruments', hash: '#arsenal', meta: '04' },
  { label: 'On Stage', hash: '#work', meta: '05' },
  { label: 'Live Reel', hash: '#stage-reel', meta: '06' },
  { label: 'Press', hash: '#milestones', meta: '07' },
  { label: 'Voices', hash: '#testimonials', meta: '08' },
  { label: 'FAQ', hash: '#faq', meta: '09' },
  { label: 'Book', hash: '#contact', meta: '10' },
];

const CreatorSignature = ({ footerBg = '#ECE8E1' }) => (
  <a
    href="https://wa.me/916361718607?text=Hi%20Sahil%2C%20I%20saw%20the%20Beat%20Gurus%20website%20and%20want%20to%20build%20something%20similar!"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Website designed and built by Mohammed Sahil — message on WhatsApp"
    className="creator-ticket group relative inline-flex items-stretch rounded-[14px] bg-[#FFFCF7] border border-[#141210]/20 no-underline w-full sm:w-auto max-w-full sm:min-w-[356px] lg:min-w-[388px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141210] focus-visible:ring-offset-4 focus-visible:ring-offset-[#ECE8E1]"
    data-cursor-hover
  >
    {/* Wide translucent gold masking-tape strip holding the backstage pass */}
    <span
      aria-hidden="true"
      className="creator-ticket-tape pointer-events-none absolute -top-[9px] left-1/2 -translate-x-1/2 -rotate-[2.2deg] w-20 h-[16px] z-20"
    />

    {/* Left Pass Body */}
    <span className="flex-1 flex flex-col justify-between min-w-0">
      {/* Top ticket metadata strip */}
      <span className="flex items-center justify-between gap-4 px-5 pt-4 pb-2 border-b border-dashed border-[#141210]/15 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#141210]/50">
        <span>Studio Credit · No. 01</span>
        <span className="text-[#141210]/70">Bangalore, IN</span>
      </span>

      {/* Center: Beat-Gurus-Paired Name */}
      <span className="flex items-center px-5 py-4">
        {/* Wordmark echoing BEAT Gurus directly across from it */}
        <span className="flex flex-col justify-center gap-1 leading-none min-w-0">
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#141210]/50">
            Designed &amp; built by
          </span>
          <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
            <span className="font-poster text-[32px] sm:text-[36px] leading-[0.84] text-[#141210]">
              MOHAMMED
            </span>
            <span
              className="font-viv-it text-[34px] sm:text-[39px] leading-[0.94]"
              style={{
                color: '#E5C200',
                WebkitTextStroke: '1.15px #141210',
                paintOrder: 'stroke fill',
                paddingRight: '0.05em',
              }}
            >
              Sahil
            </span>
          </span>
          <span className="font-hand text-[17px] leading-none text-[#141210]/65 pt-0.5">
            want a site like this? tap to chat →
          </span>
        </span>
      </span>
    </span>

    {/* Right Perforated Ticket Stub */}
    <span className="creator-ticket-stub relative w-[60px] sm:w-[66px] flex flex-col items-center justify-center gap-1.5 border-l border-dashed border-[#141210]/25 bg-[#F5F1EC] text-[#141210] rounded-r-[13px] shrink-0">
      {/* Seamless half-circle ticket punch notches matching live footer bg */}
      <span
        aria-hidden="true"
        className="absolute -top-[6px] -left-[6px] w-[11px] h-[11px] rounded-full border-b border-[#141210]/20 transition-colors duration-500"
        style={{ backgroundColor: footerBg }}
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-[6px] -left-[6px] w-[11px] h-[11px] rounded-full border-t border-[#141210]/20 transition-colors duration-500"
        style={{ backgroundColor: footerBg }}
      />
      <ArrowUpRight
        size={20}
        strokeWidth={2}
        className="creator-ticket-arrow"
      />
      <span className="font-mono text-[8.5px] font-bold uppercase tracking-[0.16em] opacity-80">
        DEV
      </span>
    </span>
  </a>
);

const formatIstTime = () => {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
};

const SiteFooter = ({ navigate, settings: passedSettings = null }) => {
  const [settings, setSettings] = useState(passedSettings);
  const [floodColor, setFloodColor] = useState(null);
  const [reveal, setReveal] = useState({ visible: false, image: '', x: 0, y: 0, bg: '#ECE8E1' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [istTime, setIstTime] = useState(() => (typeof window !== 'undefined' ? formatIstTime() : ''));

  const footerRef = useRef(null);
  const parallaxInnerRef = useRef(null);
  const darkScrimRef = useRef(null);
  const logoWordmarkRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    if (passedSettings) {
      setSettings(passedSettings);
      return undefined;
    }
    let isMounted = true;
    getSiteSettings(null).then((res) => {
      if (isMounted && res) setSettings(res);
    });
    return () => {
      isMounted = false;
    };
  }, [passedSettings]);

  // Live Bangalore IST studio clock
  useEffect(() => {
    setIstTime(formatIstTime());
    const id = window.setInterval(() => setIstTime(formatIstTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Masked parallax unveil + dark scrim fade + giant wordmark wipe + navbar hide
  useEffect(() => {
    const footer = footerRef.current;
    const inner = parallaxInnerRef.current;
    const scrim = darkScrimRef.current;
    const wordmark = logoWordmarkRef.current;
    if (!footer || !inner) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        inner,
        { yPercent: -14 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: footer,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        }
      );

      if (scrim) {
        gsap.fromTo(
          scrim,
          { opacity: 0.24 },
          {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          }
        );
      }

      if (wordmark) {
        gsap.fromTo(
          wordmark,
          { clipPath: 'inset(-25% 100% -25% 0%)' },
          {
            clipPath: 'inset(-25% 0% -25% 0%)',
            duration: 1.35,
            ease: 'power3.inOut',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: wordmark,
              start: 'top 95%',
              once: true,
            },
          }
        );
      }
    });

    const navTrigger = ScrollTrigger.create({
      trigger: footer,
      start: 'top 78%',
      end: 'bottom top',
      onToggle: (self) => {
        document.body.classList.toggle('viv-footer-active', self.isActive);
      },
    });

    return () => {
      mm.revert();
      navTrigger.kill();
      document.body.classList.remove('viv-footer-active');
    };
  }, []);

  const prefersReduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isPlainLeftClick = (e) =>
    !e || !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0);

  // Navigate to any homepage section smoothly from ANY route (home, /shows/*, /stage/*, legal pages)
  const handleSectionClick = (e, hash) => {
    if (!isPlainLeftClick(e)) return;
    if (e) e.preventDefault();

    setFloodColor(null);
    setReveal((r) => ({ ...r, visible: false }));
    document.body.classList.remove('viv-footer-active');

    const targetId = hash.replace(/^#/, '');
    const onHome = typeof window !== 'undefined' && window.location.pathname === '/';

    if (onHome) {
      if (window.location.hash !== hash) {
        window.history.pushState({}, '', hash);
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
      }
      return;
    }

    // Off-home route: switch cleanly back to /#section, wait for mount, then scroll straight in
    window.history.pushState({}, '', `/${hash}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.dispatchEvent(new Event('urlchange'));

    const scrollWhenReady = (attempts = 0) => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
      if (attempts < 16) {
        window.setTimeout(() => scrollWhenReady(attempts + 1), 60);
      }
    };

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => scrollWhenReady(0));
    });
  };

  const handleRouteClick = (e, path) => {
    if (!isPlainLeftClick(e)) return;
    if (e) e.preventDefault();
    setFloodColor(null);
    setReveal((r) => ({ ...r, visible: false }));
    document.body.classList.remove('viv-footer-active');

    if (navigate) {
      navigate(path);
    } else {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  const handleRosterClick = (e, item) => {
    if (item.slug) {
      handleRouteClick(e, `/shows/${item.slug}`);
      return;
    }
    if (item.href && item.href.startsWith('#')) {
      handleSectionClick(e, item.href);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
  };

  const handleCopyEmail = async (emailAddr) => {
    try {
      await navigator.clipboard.writeText(emailAddr);
      setCopiedEmail(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${emailAddr}`;
    }
  };

  const handleRosterEnter = (e, item) => {
    setFloodColor(item.color);
    setReveal({ visible: true, image: item.img, x: e.clientX, y: e.clientY, bg: item.color });
  };

  const handleRosterLeave = () => {
    setFloodColor(null);
    setReveal((r) => ({ ...r, visible: false }));
  };

  const email = settings?.contactEmail || 'bookings@beatgurus.org';
  const instagramUrl =
    settings?.instagramUrl || 'https://www.instagram.com/beat_gurus?igsh=NWRxaWV2amo5bW94';
  const youtubeUrl =
    settings?.youtubeUrl || settings?.youtubeChannelUrl || 'https://m.youtube.com/@BeatGurus';
  const facebookUrl =
    settings?.facebookUrl || 'https://www.facebook.com/share/1G8v4BVcoJ/';
  const googleReviewUrl =
    settings?.googleReviewUrl || 'https://maps.app.goo.gl/U3CVeMZm7xq5gdw96';

  const onHome = typeof window !== 'undefined' && window.location.pathname === '/';
  const sectionHref = (hash) => (onHome ? hash : `/${hash}`);

  return (
    <footer
      ref={footerRef}
      className="bg-section relative w-full overflow-hidden text-[#141210] rounded-t-[32px] sm:rounded-t-[44px]"
      style={{
        backgroundColor: floodColor || '#ECE8E1',
        color: '#141210',
        transition: 'background-color 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      onMouseMove={(e) => {
        if (reveal.visible) {
          setReveal((r) => ({ ...r, x: e.clientX, y: e.clientY }));
        }
      }}
      onMouseLeave={handleRosterLeave}
    >
      {/* Parallax subtle shadow scrim unveiling as footer rolls in */}
      <div
        ref={darkScrimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#141210] z-20"
        style={{ opacity: 0 }}
      />

      <div
        ref={parallaxInnerRef}
        className="relative z-10 w-full max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-12 pb-8 sm:pb-10 flex flex-col gap-12 sm:gap-14 will-change-transform"
      >
        {/* ── 1. Top Status Bar: Availability + Live IST Clock + Back to Top ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/[0.12]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#141210]/70">
            <span className="inline-flex items-center gap-2 text-[#141210] font-semibold">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#2E7D32] shrink-0 animate-pulse"
              />
              Booking Open Worldwide
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-black/25">
              /
            </span>
            <span className="tabular-nums">
              Bangalore, IN{istTime ? ` · ${istTime} IST` : ''}
            </span>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
            className="group inline-flex items-center gap-2 rounded-full bg-[#141210]/[0.06] hover:bg-[#141210] text-[#141210] hover:text-[#E5B800] border border-black/[0.12] px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] cursor-pointer transition-colors duration-300"
            data-cursor-hover
          >
            <span>Back to Top</span>
            <ArrowUp
              size={13}
              strokeWidth={2}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>

        {/* ── 2. Hero Invitation Row: Editorial Headline + Direct Booking Actions ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pb-10 sm:pb-12 border-b border-black/[0.12]">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <h2
              className="m-0 font-viv-serif text-[#141210] leading-[0.94] select-none"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 5.4rem)',
                letterSpacing: '-0.025em',
              }}
            >
              Let&apos;s make the{' '}
              <span
                className="font-viv-it inline-block"
                style={{
                  color: '#E5B800',
                  WebkitTextStroke: '1.2px #141210',
                  paintOrder: 'stroke fill',
                  paddingRight: '0.06em',
                }}
              >
                room move.
              </span>
            </h2>
            <p className="m-0 font-viv-sans text-[15px] sm:text-[16.5px] leading-[1.58] text-[#141210]/70 max-w-[540px]">
              Est. 1999 in Bangalore — 5,000+ live stages, zero backing tracks. Corporate galas,
              luxury weddings, music festivals &amp; interactive drum circles across India and
              worldwide.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-end xl:items-center lg:justify-end gap-3">
            <a
              href={sectionHref('#contact')}
              onClick={(e) => handleSectionClick(e, '#contact')}
              className="group inline-flex items-center justify-between gap-3 rounded-full bg-[#141210] text-white pl-6 pr-1.5 py-1.5 font-viv-sans text-[13.5px] font-semibold hover:bg-[#E5B800] hover:text-[#141210] transition-all duration-300 w-fit no-underline active:scale-[0.98]"
              data-cursor-hover
            >
              <span>Check Date Availability</span>
              <span className="w-9 h-9 rounded-full bg-[#E5B800] text-[#141210] group-hover:bg-[#141210] group-hover:text-[#E5B800] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={15} strokeWidth={2.1} />
              </span>
            </a>

            <a
              href={WHATSAPP_BOOKING_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full bg-white/80 hover:bg-[#141210] text-[#141210] hover:text-[#E5B800] border border-black/[0.12] px-5 py-3 font-viv-sans text-[13.5px] font-semibold transition-colors duration-300 w-fit no-underline"
              data-cursor-hover
            >
              <FaWhatsapp size={15} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* ── 3. Main Directory: Direct Contact Card + 3 Wired Columns ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column: Direct Dispatch Box + Manifesto */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="rounded-[24px] bg-white/65 border border-black/[0.08] p-6 sm:p-7 flex flex-col gap-4">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#141210]/50">
                Direct Booking Desk
              </span>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${email}`}
                  className="viv-link viv-link--thin font-viv-sans text-[16px] sm:text-[17px] font-semibold text-[#141210] truncate"
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyEmail(email)}
                  aria-label="Copy booking email address"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#141210]/[0.07] hover:bg-[#141210] hover:text-[#E5B800] text-[#141210] border-0 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors shrink-0"
                  data-cursor-hover
                >
                  {copiedEmail ? (
                    <>
                      <Check size={11} strokeWidth={2.5} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={11} strokeWidth={2} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-3 border-t border-black/[0.09] flex items-center justify-between gap-2 font-viv-sans text-[13px] text-[#141210]/65">
                <span>Typical reply</span>
                <span className="font-semibold text-[#141210]">Within 24 hours</span>
              </div>
            </div>

            <p className="m-0 font-hand text-[22px] sm:text-[24px] leading-snug text-[#141210]/75 max-w-[320px]">
              no laptops, no tracks — just skin, wood, brass, and a room full of rhythm.
            </p>
          </div>

          {/* Right 3 Balanced Columns: Shows & Voices | Explore (100% Wired) | Connect */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10 lg:pl-6 items-start">
            {/* Column 1: Shows & Instruments Roster (hover floods footer + clip-wipe image) */}
            <div>
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#141210]/50 mb-4 pb-2 border-b border-black/[0.12]">
                Shows &amp; Voices
              </div>
              <ul className="m-0 p-0 list-none flex flex-col items-start gap-1.5">
                {FOOTER_ROSTER.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.slug ? `/shows/${item.slug}` : sectionHref(item.href)}
                      onClick={(e) => handleRosterClick(e, item)}
                      onMouseEnter={(e) => handleRosterEnter(e, item)}
                      onMouseLeave={handleRosterLeave}
                      onFocus={(e) => handleRosterEnter(e, item)}
                      onBlur={handleRosterLeave}
                      className="viv-link font-viv-sans text-[#141210] leading-[1.24]"
                      style={{ fontSize: 'clamp(17px, 1.4vw, 21px)', fontWeight: 400 }}
                      data-cursor-hover
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Explore (EVERY link wired cross-route!) */}
            <div>
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#141210]/50 mb-4 pb-2 border-b border-black/[0.12]">
                Explore
              </div>
              <ul className="m-0 p-0 list-none flex flex-col items-start gap-1.5">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.hash} className="w-full">
                    <a
                      href={sectionHref(link.hash)}
                      onClick={(e) => handleSectionClick(e, link.hash)}
                      className="group viv-link font-viv-sans text-[#141210] leading-[1.24] inline-flex items-baseline gap-2.5"
                      style={{ fontSize: 'clamp(17px, 1.4vw, 21px)', fontWeight: 400 }}
                      data-cursor-hover
                    >
                      <span className="font-mono text-[10.5px] text-[#141210]/40 group-hover:text-[#9E7816] tabular-nums transition-colors">
                        {link.meta}
                      </span>
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Connect + Social Badges */}
            <div className="col-span-2 sm:col-span-1">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#141210]/50 mb-4 pb-2 border-b border-black/[0.12]">
                Connect
              </div>
              <ul className="m-0 p-0 list-none flex flex-col items-start gap-1.5">
                <li>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="viv-link font-viv-sans text-[#141210] leading-[1.24]"
                    style={{ fontSize: 'clamp(17px, 1.4vw, 21px)' }}
                    data-cursor-hover
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="viv-link font-viv-sans text-[#141210] leading-[1.24]"
                    style={{ fontSize: 'clamp(17px, 1.4vw, 21px)' }}
                    data-cursor-hover
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="viv-link font-viv-sans text-[#141210] leading-[1.24]"
                    style={{ fontSize: 'clamp(17px, 1.4vw, 21px)' }}
                    data-cursor-hover
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href={googleReviewUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="viv-link font-viv-sans text-[#141210] leading-[1.24]"
                    style={{ fontSize: 'clamp(17px, 1.4vw, 21px)' }}
                    data-cursor-hover
                  >
                    Google Reviews
                  </a>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-2.5 mt-6">
                {[
                  { href: instagramUrl, label: 'Beat Gurus on Instagram', Icon: FaInstagram, size: 15 },
                  { href: youtubeUrl, label: 'Beat Gurus on YouTube', Icon: FaYoutube, size: 15 },
                  { href: facebookUrl, label: 'Beat Gurus on Facebook', Icon: FaFacebookF, size: 14 },
                  { href: googleReviewUrl, label: 'Beat Gurus Google Reviews', Icon: FaGoogle, size: 13 },
                ].map(({ href, label, Icon, size }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-[#141210] text-[#ECE8E1] flex items-center justify-center hover:bg-[#E5B800] hover:text-[#141210] hover:-translate-y-0.5 transition-all duration-300"
                    data-cursor-hover
                  >
                    <Icon size={size} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── 4. Monumental Closing Logo + Featured Developer Studio Pass ── */}
        <div className="pt-8 sm:pt-10 border-t border-black/[0.12] flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-8 select-none">
          <div className="flex flex-col gap-3">
            <a
              ref={logoWordmarkRef}
              href="/"
              onClick={(e) => handleRouteClick(e, '/')}
              aria-label="Beat Gurus Home"
              className="inline-flex items-end gap-4 sm:gap-5 no-underline group w-fit"
              data-cursor-hover
            >
              <img
                src="/images/logo-cutout.webp"
                alt="Beat Gurus"
                className="w-16 sm:w-20 lg:w-24 h-auto block shrink-0 mb-1 transition-transform duration-500 group-hover:rotate-[-4deg]"
                loading="lazy"
              />
              <span
                className="inline-flex items-baseline gap-2.5 sm:gap-4 whitespace-nowrap"
                style={{ fontSize: 'clamp(3.3rem, 9vw, 8.6rem)' }}
              >
                <span className="font-poster text-[#141210] leading-[0.84]">BEAT</span>
                <span
                  className="font-viv-it leading-[1.02]"
                  style={{
                    color: '#E5C200',
                    WebkitTextStroke: '1.4px #141210',
                    paintOrder: 'stroke fill',
                    paddingRight: '0.06em',
                  }}
                >
                  Gurus
                </span>
              </span>
            </a>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#141210]/45 pl-1">
              The Rhythm of the Soul · Est. 1999 · Bangalore
            </span>
          </div>

          <div className="pt-2 lg:pb-1 lg:pr-1 shrink-0 w-full sm:w-auto">
            <CreatorSignature footerBg={floodColor || '#ECE8E1'} />
          </div>
        </div>

        {/* ── 5. Clean Copyright & Legal Baseline Bar ── */}
        <div className="pt-5 border-t border-black/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-viv-sans text-[13px] font-medium text-[#141210]/65">
          <span className="text-[#141210] shrink-0">
            &copy; {new Date().getFullYear()} Beat Gurus · Bangalore
          </span>

          <div className="flex flex-wrap sm:justify-end items-center gap-x-6 gap-y-2">
            <a
              href="/privacy-policy"
              onClick={(e) => handleRouteClick(e, '/privacy-policy')}
              className="viv-link viv-link--thin hover:text-[#141210]"
              data-cursor-hover
            >
              Privacy
            </a>
            <a
              href="/terms-of-use"
              onClick={(e) => handleRouteClick(e, '/terms-of-use')}
              className="viv-link viv-link--thin hover:text-[#141210]"
              data-cursor-hover
            >
              Terms
            </a>
            <a
              href="/disclaimer"
              onClick={(e) => handleRouteClick(e, '/disclaimer')}
              className="viv-link viv-link--thin hover:text-[#141210]"
              data-cursor-hover
            >
              Disclaimer
            </a>
          </div>
        </div>
      </div>

      {/* Cursor-following opposing clip-wipe image preview on roster hover */}
      <VivHoverReveal
        image={reveal.image}
        visible={reveal.visible}
        x={reveal.x}
        y={reveal.y}
        bgColor={reveal.bg}
      />
    </footer>
  );
};

export default SiteFooter;
