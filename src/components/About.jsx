import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import VivHoverReveal from './VivHoverReveal';

const SCENES = [
  {
    idx: '01',
    label: 'Green Rhythm · 1999',
    caption: 'A small rented outhouse in Bangalore — hand drums, zero laptops.',
    image: '/images/perc-image.webp',
    alt: 'Acoustic djembe, darbuka, and didgeridoo kit in warm stage light',
    bg: '#D3C4AD',
  },
  {
    idx: '02',
    label: 'The Founders',
    caption: 'Ganesh “Kachu” Govindswamy & Prashanth Muralidhar turned a duo into a collective.',
    image: '/images/gallery/ce35c80c-66a.webp',
    alt: 'Beat Gurus founders and ensemble performing live',
    bg: '#D3B6AA',
  },
  {
    idx: '03',
    label: '5,000+ Live Stages',
    caption: 'BBC World Travel Awards, Oslo Cultural Evening, and 200-drummer gatherings.',
    image: '/images/gallery/f2f6f379-b6e.webp',
    alt: 'Beat Gurus live mainstage concert performance',
    bg: '#B1BDCA',
  },
];

const SENTENCE = [
  { t: 'Beat', it: true, gate: 0.0 },
  { t: 'Gurus', it: true, gate: 0.03 },
  { t: 'began', it: false, gate: 0.06 },
  { t: 'with', it: false, gate: 0.09 },
  { t: 'two', it: true, gate: 0.12 },
  { t: 'drummers,', it: true, gate: 0.16 },
  { t: 'zero', it: true, gate: 0.22 },
  { t: 'laptops,', it: true, gate: 0.26 },
  { t: 'and', it: false, gate: 0.30 },
  { t: 'a', it: false, gate: 0.33 },
  { t: 'rented', it: true, gate: 0.37 },
  { t: 'outhouse', it: true, gate: 0.42 },
  { t: 'in', it: false, gate: 0.47 },
  { t: 'Bangalore.', it: true, gate: 0.52 },
];

const FOUNDERS = [
  {
    name: 'Ganesh “Kachu” Govindswamy',
    role: 'Co-Founder · Djembe & Direction',
    note: 'Carnatic & temple percussion roots meeting the West African djembe.',
    image: '/images/gallery/ce35c80c-66a.webp',
    bg: '#D3B6AA',
  },
  {
    name: 'Prashanth Muralidhar',
    role: 'Co-Founder · Green Rhythm, 1999',
    note: 'Shaped the original duo into Bangalore’s first world-percussion ensemble.',
    image: '/images/gallery/f2f6f379-b6e.webp',
    bg: '#B1BDCA',
  },
];

// Single scroll-illuminated word inside the giant serif sentence
const StoryWord = ({ word, progress, reduced }) => {
  const opacity = useTransform(
    progress,
    [Math.max(0, word.gate - 0.08), word.gate + 0.12],
    [0.24, 1]
  );
  return (
    <motion.span
      style={{ opacity: reduced ? 1 : opacity }}
      className={`inline-block mr-[0.22em] will-change-[opacity] ${
        word.it ? 'font-viv-it' : ''
      }`}
    >
      {word.t}
    </motion.span>
  );
};

const About = () => {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [reveal, setReveal] = useState({ visible: false, image: '', x: 0, y: 0, bg: '#D3B6AA' });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });

  // Track active story scene from scroll progress
  useMotionValueEvent(smooth, 'change', (v) => {
    const next = v < 0.36 ? 0 : v < 0.72 ? 1 : 2;
    setSceneIdx((prev) => (prev === next ? prev : next));
  });

  // Scroll-driven sharp vertical clip-path wipes (completes cleanly before exiting pin!)
  const clip2 = useTransform(smooth, [0.24, 0.44], ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const scale2 = useTransform(smooth, [0.24, 0.52], [1.08, 1.0]);
  const clip3 = useTransform(smooth, [0.54, 0.76], ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const scale3 = useTransform(smooth, [0.54, 0.84], [1.08, 1.0]);
  const scale1 = useTransform(smooth, [0.0, 0.42], [1.0, 1.06]);
  const barScaleX = useTransform(smooth, [0, 0.92], [0.08, 1]);

  const activeScene = SCENES[sceneIdx] || SCENES[0];

  return (
    <section
      ref={containerRef}
      id="about"
      className="bg-section relative w-full bg-white text-black h-[200svh] lg:h-[220vh]"
      style={{
        backgroundColor: '#ffffff',
        color: '#000000',
      }}
      onMouseMove={(e) => {
        if (reveal.visible) {
          setReveal((r) => ({ ...r, x: e.clientX, y: e.clientY }));
        }
      }}
    >
      {/* Pinned ViV Asymmetric Split — live scroll choreography on BOTH mobile & desktop */}
      <div className="sticky top-0 min-h-[100svh] w-full flex items-center px-4 sm:px-7 lg:px-10 pt-20 pb-6 lg:pt-28 lg:pb-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-start lg:items-center">
          {/* LEFT: Monumental ViV Editorial Serif Sentence + Quiet Founder Credits */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 sm:gap-8 lg:gap-14">
            <div>
              <h2
                className="font-viv-serif m-0 text-black"
                style={{
                  fontSize: 'clamp(28px, 5.6vw, 84px)',
                  lineHeight: 0.99,
                  letterSpacing: '-0.02em',
                  fontWeight: 400,
                }}
              >
                {SENTENCE.map((word, idx) => (
                  <span
                    key={idx}
                    style={idx === 0 ? { marginLeft: 'clamp(0px, 6vw, 90px)' } : undefined}
                    className="inline-block"
                  >
                    <StoryWord word={word} progress={smooth} reduced={prefersReducedMotion} />
                  </span>
                ))}
              </h2>
            </div>

            {/* Minimal Founder Lines right below the sentence (zero cards, zero boxes) */}
            <div className="lg:pl-[6vw] flex flex-col border-t border-black/15 max-w-[660px]">
              {FOUNDERS.map((f) => (
                <div
                  key={f.name}
                  onMouseEnter={(e) =>
                    setReveal({ visible: true, image: f.image, x: e.clientX, y: e.clientY, bg: f.bg })
                  }
                  onMouseLeave={() => setReveal((r) => ({ ...r, visible: false }))}
                  className="py-2.5 sm:py-4 lg:py-5 border-b border-black/15 flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-6 cursor-default group"
                  data-cursor-hover
                >
                  <div>
                    <div className="font-viv-sans text-[15px] sm:text-[18px] lg:text-[20px] font-medium text-black leading-tight group-hover:opacity-65 transition-opacity">
                      {f.name}
                    </div>
                    <div className="hidden sm:block font-viv-sans text-[13px] text-black/55 mt-1">
                      {f.note}
                    </div>
                  </div>
                  <span className="font-viv-it text-[14.5px] sm:text-[18px] text-black/75 shrink-0">
                    {f.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Pinned Sharp 0px Photo Wipe Stack + Live Company Copy */}
          <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-5 lg:max-w-[490px] lg:ml-auto w-full">
            <div
              className="relative w-full overflow-hidden rounded-[18px] lg:rounded-none bg-[#e8e8e8] aspect-[16/10] sm:aspect-[4/3] lg:aspect-[4/5] lg:max-h-[540px]"
            >
              {/* Layer 1 — 1999 Green Rhythm */}
              <motion.img
                src={SCENES[0].image}
                alt={SCENES[0].alt}
                style={prefersReducedMotion ? undefined : { scale: scale1, willChange: 'transform' }}
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
              />

              {/* Layer 2 — Founders & Ensemble (scroll-scrubbed vertical clip wipe) */}
              {!prefersReducedMotion && (
                <motion.div
                  style={{ clipPath: clip2, willChange: 'clip-path' }}
                  className="absolute inset-0 w-full h-full overflow-hidden"
                >
                  <motion.img
                    src={SCENES[1].image}
                    alt={SCENES[1].alt}
                    style={{ scale: scale2, willChange: 'transform' }}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              )}

              {/* Layer 3 — Global Mainstage Collective */}
              {!prefersReducedMotion && (
                <motion.div
                  style={{ clipPath: clip3, willChange: 'clip-path' }}
                  className="absolute inset-0 w-full h-full overflow-hidden"
                >
                  <motion.img
                    src={SCENES[2].image}
                    alt={SCENES[2].alt}
                    style={{ scale: scale3, willChange: 'transform' }}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              )}
            </div>

            {/* Minimal Dynamic Caption + Scroll Progress Hairline */}
            <div className="flex flex-col gap-3">
              <div className="w-full h-px bg-black/15 relative overflow-hidden">
                <motion.div
                  style={{
                    scaleX: prefersReducedMotion ? 1 : barScaleX,
                    transformOrigin: '0% 50%',
                  }}
                  className="absolute inset-y-0 left-0 w-full bg-black"
                />
              </div>

              <div className="flex items-baseline justify-between gap-4 font-viv-sans text-[13px] font-medium">
                <span className="text-black">{activeScene.label}</span>
                <span className="text-black/45 tabular-nums shrink-0">
                  {activeScene.idx} / 03
                </span>
              </div>

              <p className="font-viv-sans text-[15px] leading-[1.5] text-black/70 m-0 min-h-[44px]">
                {activeScene.caption}
              </p>

              <div className="pt-1 flex items-center gap-6 font-viv-sans text-[13px] font-medium">
                <a href="#instruments" className="viv-link viv-link--thin text-black">
                  21 Acoustic Instruments
                </a>
                <a href="#milestones" className="viv-link viv-link--thin text-black/60 hover:text-black">
                  Press Archive
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exact ViV cursor-following clip-wipe portrait when hovering founder lines */}
      <VivHoverReveal
        image={reveal.image}
        visible={reveal.visible}
        x={reveal.x}
        y={reveal.y}
        bgColor={reveal.bg}
      />
    </section>
  );
};

export default About;
