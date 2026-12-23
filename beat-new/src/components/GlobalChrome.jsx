import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, ArrowUpRight, X } from 'lucide-react';
import { MENU_LINKS } from '../data/content';
import { startBeatLoop, stopBeatLoop, playClickTick } from '../utils/rhythmAudio';

export function GlobalChrome({ route, navigate, ready }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    return () => stopBeatLoop();
  }, []);

  const toggleSound = () => {
    if (soundOn) {
      stopBeatLoop();
      setSoundOn(false);
    } else {
      startBeatLoop();
      setSoundOn(true);
    }
  };

  const handleNav = (target) => {
    playClickTick();
    setMenuOpen(false);
    navigate(target);
  };

  return (
    <>
      {/* TOP-LEFT PERFORATED CORNER MARK */}
      <button
        type="button"
        onClick={() => handleNav('/')}
        className="fixed top-4 left-4 sm:top-6 sm:left-6 z-[700] flex items-stretch gap-3 text-left cursor-pointer group bg-transparent border-0 p-0"
        aria-label="Go to Beat Gurus home"
      >
        <span
          aria-hidden="true"
          className="w-[3px] rounded-full opacity-80"
          style={{
            backgroundImage: 'radial-gradient(circle, #FFD400 45%, transparent 50%)',
            backgroundRepeat: 'repeat-y',
            backgroundSize: '3px 7px',
          }}
        />
        <span
          className="flex flex-col px-2.5 py-1.5 rounded-md transition-transform duration-200 group-hover:-rotate-1"
          style={{
            backgroundColor: 'rgba(20, 17, 14, 0.88)',
            backdropFilter: 'blur(8px)',
            color: '#F4F1EA',
            border: '1px solid rgba(255, 212, 0, 0.25)',
          }}
        >
          <span className="font-poster text-sm sm:text-base tracking-wide leading-none text-[#FFD400]">
            BEAT GURUS
          </span>
          <span className="font-body text-[0.58rem] sm:text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#F4F1EA]/80 mt-0.5 leading-tight">
            Pure Acoustic • Bangalore
          </span>
        </span>
      </button>

      {/* TOP-RIGHT "PULL ME" SWALLOWTAIL RIBBON MENU */}
      <div className="fixed top-0 right-4 sm:right-6 z-[800]">
        {!menuOpen && (
          <motion.button
            type="button"
            onClick={() => {
              playClickTick();
              setMenuOpen(true);
            }}
            initial={{ y: -90 }}
            animate={{ y: ready ? 0 : -90 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.15 }}
            whileHover={{ y: 6 }}
            whileTap={{ y: 12 }}
            className="pull-tab-ribbon relative w-[86px] sm:w-[104px] pt-3 pb-7 px-3 flex flex-col items-center gap-1 cursor-pointer border-0 shadow-xl"
            style={{
              backgroundColor: '#F4F1EA',
              color: '#14110E',
            }}
            aria-label="Open navigation menu"
          >
            <span
              aria-hidden="true"
              className="w-full h-[2px] opacity-60 mb-1"
              style={{ borderTop: '2px dotted #14110E' }}
            />
            <span className="font-poster text-sm sm:text-base tracking-wide leading-none">
              PULL ME
            </span>
            <span className="font-body text-[0.55rem] font-bold uppercase tracking-[0.16em] opacity-60">
              MENU ↓
            </span>
          </motion.button>
        )}

        <AnimatePresence>
          {menuOpen && (
            <>
              {/* Subtle click-away backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 bg-black/45 backdrop-blur-[2px] z-[790]"
              />

              {/* Unrolling cream paper sheet */}
              <motion.aside
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
                initial={{ y: '-105%' }}
                animate={{ y: 0 }}
                exit={{ y: '-105%' }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="fixed top-0 right-0 z-[810] w-[min(92vw,420px)] paper-surface shadow-2xl overflow-hidden"
                style={{
                  backgroundColor: '#F4F1EA',
                  color: '#14110E',
                  borderBottomLeftRadius: '22px',
                  borderLeft: '2px solid #14110E',
                  borderBottom: '2px solid #14110E',
                }}
              >
                {/* Header bar with dotted rule */}
                <div
                  className="flex items-center justify-between px-6 py-4"
                  style={{ borderBottom: '2px dotted rgba(20, 17, 14, 0.3)' }}
                >
                  <span className="font-body text-xs font-extrabold uppercase tracking-[0.18em] opacity-70">
                    BACKSTAGE PASS • 26&apos;
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:rotate-90"
                    style={{
                      backgroundColor: '#14110E',
                      color: '#FFD400',
                      border: 'none',
                    }}
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Stacked navigation rows with dotted dividers & hover thumbnail */}
                <nav className="relative flex flex-col px-6 py-3">
                  {MENU_LINKS.map((item, idx) => {
                    const active = route === item.route;
                    const isHovered = hoveredLink === item.route;
                    return (
                      <button
                        key={item.route}
                        type="button"
                        onClick={() => handleNav(item.route)}
                        onMouseEnter={() => setHoveredLink(item.route)}
                        onMouseLeave={() => setHoveredLink(null)}
                        className="group relative w-full text-left py-4 flex items-center justify-between gap-4 cursor-pointer bg-transparent border-0"
                        style={{
                          borderBottom:
                            idx === MENU_LINKS.length - 1
                              ? 'none'
                              : '2px dotted rgba(20, 17, 14, 0.25)',
                        }}
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="font-body text-xs font-extrabold text-[#B80F3E]">
                            {item.code}
                          </span>
                          <span
                            className="font-poster text-4xl sm:text-5xl tracking-tight leading-none transition-transform duration-200 group-hover:translate-x-1.5"
                            style={{ color: active ? '#FF6B1A' : '#14110E' }}
                          >
                            {item.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {isHovered && (
                            <motion.img
                              initial={{ scale: 0.5, rotate: -14, opacity: 0 }}
                              animate={{ scale: 1, rotate: -5, opacity: 1 }}
                              exit={{ scale: 0.5, opacity: 0 }}
                              src={item.thumb}
                              alt=""
                              className="w-14 h-14 rounded-xl object-cover shadow-lg border-2 border-[#14110E]"
                            />
                          )}
                          <span
                            className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                            style={{
                              backgroundColor: isHovered || active ? '#FFD400' : 'rgba(20,17,14,0.08)',
                              color: '#14110E',
                            }}
                          >
                            <ArrowUpRight size={16} />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </nav>

                {/* Menu Footer */}
                <div
                  className="px-6 py-4 flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em]"
                  style={{
                    backgroundColor: '#FFD400',
                    color: '#14110E',
                    borderTop: '2px solid #14110E',
                  }}
                >
                  <span>bookings@beatgurus.org</span>
                  <span className="font-hand text-sm normal-case tracking-normal">zero tracks!</span>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* BOTTOM-RIGHT ACOUSTIC DJEMBE SOUND TOGGLE PILL */}
      <motion.button
        type="button"
        onClick={toggleSound}
        aria-pressed={soundOn}
        aria-label={soundOn ? 'Mute live djembe beat' : 'Play live djembe beat'}
        initial={{ y: 120 }}
        animate={{ y: ready ? 0 : 120 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.25 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[750] flex items-center gap-2 px-1.5 py-1.5 rounded-full cursor-pointer shadow-2xl transition-colors duration-300"
        style={{
          backgroundColor: soundOn ? '#FFD400' : '#FFFFFF',
          border: '2px solid #14110E',
          color: '#14110E',
          minWidth: '108px',
        }}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
            soundOn ? 'order-2' : 'order-1'
          }`}
          style={{
            backgroundColor: '#14110E',
            color: '#FFD400',
          }}
        >
          {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </motion.span>
        <span
          className={`font-poster text-xs tracking-wider px-2 leading-none ${
            soundOn ? 'order-1' : 'order-2'
          }`}
        >
          {soundOn ? 'BEAT ON' : 'SOUND'}
        </span>
      </motion.button>
    </>
  );
}
