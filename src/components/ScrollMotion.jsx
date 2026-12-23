import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

function wrap(min, max, v) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

/**
 * Razor-thin gold scroll progress rail pinned to the top edge of the viewport.
 */
export const ScrollProgressRail = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[9999] pointer-events-none"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        background: '#11100E',
      }}
    />
  );
};

/**
 * Scroll-velocity reactive marquee with gentle kinetic skew.
 * Drifts continuously and accelerates / reverses direction with user scroll speed.
 */
export const VelocityMarquee = ({
  children,
  baseVelocity = -2.2,
  className = '',
  trackClassName = '',
  enableSkew = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4.5], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1400, 0, 1400], [-6, 0, 6]);

  const directionFactor = useRef(baseVelocity < 0 ? -1 : 1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    let moveBy = directionFactor.current * Math.abs(baseVelocity) * (delta / 1000);

    const vf = velocityFactor.get();
    if (vf < 0) {
      directionFactor.current = baseVelocity < 0 ? 1 : -1;
    } else if (vf > 0) {
      directionFactor.current = baseVelocity < 0 ? -1 : 1;
    }

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 6);
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className={`inline-flex will-change-transform ${trackClassName}`}
        style={{
          x: shouldReduceMotion ? '0%' : x,
          skewX: shouldReduceMotion || !enableSkew ? 0 : skewX,
        }}
      >
        <div className="inline-flex shrink-0 items-center">{children}</div>
        <div className="inline-flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

const SECTIONS = [
  { id: 'home', label: 'Stage' },
  { id: 'about', label: 'Story' },
  { id: 'work', label: 'Gallery' },
  { id: 'services', label: 'Offerings' },
  { id: 'showtypes', label: 'Sets' },
  { id: 'stage-reel', label: 'Film' },
  { id: 'instruments', label: 'Arsenal' },
  { id: 'testimonials', label: 'Voices' },
  { id: 'milestones', label: 'Press' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Book' },
];

/**
 * Minimalist right-edge scroll spy indicator (desktop xl+ only).
 */
export const SectionScrollSpy = () => {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= marker) {
            current = s.id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Section progress navigation"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-[450] flex-col items-end gap-2.5 pointer-events-auto"
    >
      {SECTIONS.map((s) => {
        const isActive = activeId === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollTo(s.id)}
            aria-label={`Jump to ${s.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer"
          >
            <span
              className="font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] px-2 py-0.5 transition-all duration-200 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              style={{
                backgroundColor: '#0E0D0B',
                color: '#F8F6F2',
              }}
            >
              {s.label}
            </span>
            <span
              className="block transition-all duration-300"
              style={{
                width: isActive ? '22px' : '8px',
                height: '1.5px',
                backgroundColor: isActive ? '#0E0D0B' : 'rgba(14, 13, 11, 0.28)',
              }}
            />
          </button>
        );
      })}
    </nav>
  );
};
