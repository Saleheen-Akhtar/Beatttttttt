import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/**
 * Sweet-Tape-style Footer:
 * Deep espresso paper overlapping upward with a curved mask, nav links, socials,
 * and an edge-to-edge giant gold "HIT THE PULSE" wordmark.
 */
export function Footer({ navigate }) {
  const nav = [
    { label: 'OUR SHOWS', route: '/shows' },
    { label: 'LEGACY', route: '/about' },
    { label: 'PRESS', route: '/press' },
    { label: 'BOOK US', route: '/contact' },
  ];

  return (
    <footer className="relative text-[#F4F1EA] paper-surface-dark overflow-hidden" style={{ backgroundColor: '#14110E' }}>
      {/* Top curved overlap transition */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-1 pointer-events-none leading-none"
        style={{ zIndex: 2 }}
      >
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 sm:h-16 block">
          <path d="M0,0 L1440,0 L1440,12 C1060,82 380,82 0,12 Z" fill="#FFD400" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 pt-24 sm:pt-32 pb-8">
        {/* Top Row: Links + Socials + Copyright */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-12" style={{ borderBottom: '2px dotted rgba(255, 212, 0, 0.28)' }}>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-8 gap-y-4">
            {nav.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => navigate(item.route)}
                className="font-poster text-2xl sm:text-3xl text-[#F4F1EA] hover:text-[#FFD400] transition-colors cursor-pointer bg-transparent border-0 p-0 text-left inline-flex items-center gap-1"
              >
                {item.label}
                <ArrowUpRight size={18} className="opacity-60" />
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold uppercase tracking-[0.14em]">
            <a
              href="https://www.instagram.com/beat_gurus"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full border border-[#FFD400]/40 hover:bg-[#FFD400] hover:text-[#14110E] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://m.youtube.com/@BeatGurus"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full border border-[#FFD400]/40 hover:bg-[#FFD400] hover:text-[#14110E] transition-colors"
            >
              YouTube
            </a>
            <a
              href="https://www.facebook.com/share/1G8v4BVcoJ/"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full border border-[#FFD400]/40 hover:bg-[#FFD400] hover:text-[#14110E] transition-colors"
            >
              Facebook
            </a>
          </div>
        </div>

        {/* Meta line */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F1EA]/60">
          <span>© {new Date().getFullYear()} Beat Gurus — Bangalore, India</span>
          <a href="mailto:bookings@beatgurus.org" className="text-[#FFD400] hover:underline">
            bookings@beatgurus.org
          </a>
        </div>

        {/* Edge-to-Edge Giant Gold Wordmark */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pt-4 select-none overflow-hidden"
        >
          <p
            className="font-poster text-[#FFD400] text-center whitespace-nowrap m-0"
            style={{
              fontSize: 'clamp(4.4rem, 18.8vw, 22rem)',
              lineHeight: 0.78,
              letterSpacing: '-0.025em',
            }}
          >
            HIT THE PULSE
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
