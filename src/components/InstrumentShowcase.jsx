import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { TiltedGridHero } from '@/components/ui/tilted-grid-hero';
import { getInstruments } from '../sanity/api';

const DEFAULT_INSTRUMENTS = [
  { _id: 'inst-1', title: 'Djembe', image: '/images/drum.webp', objectPosition: 'center' },
  { _id: 'inst-2', title: 'Didgeridoo', image: '/images/flute.webp', objectPosition: 'center' },
  { _id: 'inst-3', title: 'Congas', image: '/images/gallery/congas.webp', objectPosition: 'center' },
  { _id: 'inst-4', title: 'Bongos', image: '/images/gallery/bongos.webp', objectPosition: 'center' },
  { _id: 'inst-5', title: 'Kanjira', image: '/images/gallery/kanjira.webp', objectPosition: 'center' },
  { _id: 'inst-6', title: 'Cajon', image: '/images/gallery/cajon.webp', objectPosition: 'center' },
  { _id: 'inst-7', title: 'Flute', image: '/images/gallery/flute-stage.webp', objectPosition: 'center 25%' },
];

export default function InstrumentShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef(null);
  const [items, setItems] = useState(DEFAULT_INSTRUMENTS);
  const [hoveredName, setHoveredName] = useState('');
  const [tappedName, setTappedName] = useState('');
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const pointerActiveRef = useRef(false);
  const pointerClientRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    let isMounted = true;
    getInstruments(DEFAULT_INSTRUMENTS).then((res) => {
      if (isMounted && Array.isArray(res) && res.length > 0) {
        const merged = res.map((r, i) => {
          const fb = DEFAULT_INSTRUMENTS[i % DEFAULT_INSTRUMENTS.length];
          const useLocalImg =
            !r.image ||
            String(r.image).includes('github.com/user-attachments') ||
            String(r.image).includes('flute-inst');
          return {
            ...fb,
            ...r,
            image: useLocalImg ? fb.image : r.image,
          };
        });
        setItems(merged);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const cylinderImages = useMemo(
    () =>
      items.map((item) => ({
        src: item.image,
        alt: item.title,
        label: item.title,
        objectPosition: item.objectPosition || 'center',
      })),
    [items]
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!pointerActiveRef.current) return;
      const { x, y } = pointerClientRef.current;
      const hit = document.elementFromPoint(x, y);
      const label = hit?.closest?.('[data-tile-label]')?.getAttribute('data-tile-label') || '';
      setHoveredName((prev) => (prev === label ? prev : label));
    }, 120);
    return () => window.clearInterval(id);
  }, []);

  const handlePointerMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerActiveRef.current = true;
    pointerClientRef.current = { x: e.clientX, y: e.clientY };
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const label = hit?.closest?.('[data-tile-label]')?.getAttribute('data-tile-label') || '';
    setHoveredName((prev) => (prev === label ? prev : label));
  };

  return (
    <section
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="bg-section relative w-full overflow-hidden bg-white text-[#141210]"
      style={{
        backgroundColor: '#FFFFFF',
        padding: 'clamp(72px, 10vh, 128px) 0 clamp(36px, 5vh, 64px)',
      }}
    >
      {/* Pure Minimal Header */}
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-7 lg:px-10 text-center pb-4 sm:pb-6">
        <h2
          id="arsenal-heading"
          className="m-0 flex flex-wrap items-baseline justify-center gap-x-3 select-none"
        >
          <span
            className="font-viv-serif text-[#141210] leading-[0.95]"
            style={{
              fontSize: 'clamp(3rem, 6.2vw, 5.6rem)',
              letterSpacing: '-0.025em',
            }}
          >
            The Sound
          </span>
          <span
            className="font-viv-it leading-[1.04]"
            style={{
              color: '#E5B800',
              WebkitTextStroke: '1.2px #141210',
              paintOrder: 'stroke fill',
              paddingRight: '0.06em',
              fontSize: 'clamp(3.2rem, 6.6vw, 6rem)',
              letterSpacing: '-0.02em',
            }}
          >
            Arsenal.
          </span>
        </h2>
        <p className="m-0 mt-2 font-hand text-[20px] sm:text-[24px] text-[#141210]/70 leading-snug">
          seven world instruments · tap or hover any card.
        </p>
      </div>

      {/* Pure Big Curved 3D Rotating Cards — hovering or tapping shows only the instrument name */}
      <div
        ref={stageRef}
        onClick={(e) => {
          const hit = document.elementFromPoint(e.clientX, e.clientY);
          const label = hit?.closest?.('[data-tile-label]')?.getAttribute('data-tile-label') || '';
          if (label) {
            setTappedName(label);
            window.setTimeout(() => setTappedName((p) => (p === label ? '' : p)), 2600);
          }
        }}
        onPointerLeave={() => {
          pointerActiveRef.current = false;
          setHoveredName('');
        }}
        className="relative w-full"
      >
        <TiltedGridHero
          images={cylinderImages}
          speed={4.6}
          tileHeight={isMobile ? 76 : 60}
          aspectRatio={isMobile ? 1.24 : 1.36}
          gap={isMobile ? 5 : 4.5}
          axis={50}
          curve={isMobile ? 50 : 54}
          fade={isMobile ? 8 : 11}
          sliceClassName="bg-[#EFEAE2]"
          onTileHover={(img) => {
            if (img?.label) setHoveredName(img.label);
          }}
          onTilePointerMove={handlePointerMove}
          className="w-full h-[250px] sm:h-[460px] lg:h-[600px] bg-white"
        />

        {/* Mobile Tap Label Pill */}
        <AnimatePresence>
          {tappedName && (
            <motion.div
              key={`mob-${tappedName}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.22 }}
              className="md:hidden pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-30 rounded-full bg-[#141210] text-[#E5B800] px-5 py-2 font-viv-serif text-[20px] leading-none whitespace-nowrap"
              style={{ boxShadow: '0 10px 26px rgba(20, 18, 16, 0.24)' }}
            >
              {tappedName}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal Cursor-Following Instrument Name Label (Desktop) */}
        <AnimatePresence>
          {hoveredName && (
            <motion.div
              key="arsenal-hover-name"
              aria-live="polite"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: cursorPos.x,
                y: cursorPos.y,
              }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              transition={{
                opacity: { duration: 0.16 },
                scale: { duration: 0.18 },
                x: { type: 'spring', stiffness: 460, damping: 34, mass: 0.4 },
                y: { type: 'spring', stiffness: 460, damping: 34, mass: 0.4 },
              }}
              className="pointer-events-none hidden md:flex items-center justify-center absolute top-0 left-0 -translate-x-1/2 -translate-y-[145%] z-30 rounded-full bg-[#141210] text-[#E5B800] px-5 py-2 font-viv-serif text-[22px] leading-none whitespace-nowrap"
              style={{ boxShadow: '0 14px 36px rgba(20, 18, 16, 0.22)' }}
            >
              {hoveredName}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
