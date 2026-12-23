import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/**
 * Sweet-Tape-inspired "make-it-stick" closing CTA:
 * Two side-by-side giant-radius arch/pill cards joined across the middle
 * seam by a scroll-peeling translucent masking tape strip!
 */
export function MakeItLoudCTA({ navigate }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const tapeLift = useTransform(scrollYProgress, [0.15, 0.75], [0, -48]);
  const tapeRotate = useTransform(scrollYProgress, [0.15, 0.75], [-6, -18]);
  const tapeScaleY = useTransform(scrollYProgress, [0.15, 0.75], [1, 0.72]);

  return (
    <section
      ref={ref}
      className="relative w-full paper-surface pt-14 pb-24 sm:pb-32"
      style={{ backgroundColor: '#FFD400' }}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 relative z-10">
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-4 items-stretch">
          {/* LEFT CARD: Full-bleed giant-radius photo card */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden border-[3px] border-[#14110E] shadow-2xl min-h-[340px] sm:min-h-[440px]"
            style={{ borderRadius: 'clamp(44px, 7vw, 110px)' }}
          >
            <img
              src="https://github.com/user-attachments/assets/f2f6f379-b6e6-43ce-80be-f81994c121f2"
              alt="Beat Gurus performing live on stage"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(20,17,14,0.65), transparent 55%)',
              }}
            />
            <span
              className="perf-tag absolute bottom-7 left-7"
              style={{ backgroundColor: '#FFD400', color: '#14110E', transform: 'rotate(-2deg)' }}
            >
              5,000+ LIVE SHOWS
            </span>
          </motion.div>

          {/* CENTER SCROLL-PEELING TRANSLUCENT MASKING TAPE */}
          <motion.div
            aria-hidden="true"
            style={{
              y: tapeLift,
              rotate: tapeRotate,
              scaleY: tapeScaleY,
              transformOrigin: 'bottom center',
            }}
            className="hidden lg:block pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-52 z-30 shadow-xl"
          >
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(180deg, rgba(255,244,196,0.92), rgba(240,214,150,0.78))',
                clipPath:
                  'polygon(4% 0%, 96% 2%, 100% 96%, 92% 100%, 5% 98%, 0% 92%)',
                border: '1px solid rgba(20,17,14,0.18)',
                backdropFilter: 'blur(2px)',
              }}
            />
          </motion.div>

          {/* RIGHT CARD: Deep Espresso CTA Card */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col justify-between p-10 sm:p-14 border-[3px] border-[#14110E] shadow-2xl min-h-[340px] sm:min-h-[440px] paper-surface-dark overflow-hidden"
            style={{
              backgroundColor: '#14110E',
              color: '#F4F1EA',
              borderRadius: 'clamp(44px, 7vw, 110px)',
            }}
          >
            <div className="relative z-10 flex items-center justify-between">
              <span
                className="perf-tag"
                style={{ backgroundColor: '#FF6B1A', color: '#14110E', transform: 'rotate(2deg)' }}
              >
                BOOK 2026 / 27
              </span>
              <span className="font-hand text-xl text-[#FFD400] hidden sm:inline">let&apos;s jam!</span>
            </div>

            <div className="relative z-10 my-6">
              <h2
                className="font-poster text-[#FFD400] m-0"
                style={{ fontSize: 'clamp(3rem, 6.2vw, 5.4rem)', lineHeight: 0.84 }}
              >
                LET&apos;S MAKE <br /> IT LOUD!
              </h2>
              <p className="font-body text-sm sm:text-base font-medium text-[#F4F1EA]/80 mt-4 max-w-sm leading-relaxed">
                Got a festival stage, corporate keynote, or wedding baraat that needs an unforgettable live heartbeat? We bring the drums.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-poster text-xl tracking-wide cursor-pointer border-0 transition-transform hover:scale-105"
                style={{ backgroundColor: '#FFD400', color: '#14110E' }}
              >
                BOOK BEAT GURUS
                <ArrowUpRight size={20} strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={() => navigate('/shows')}
                className="inline-flex items-center gap-1.5 px-6 py-4 rounded-full font-poster text-lg tracking-wide cursor-pointer transition-colors hover:bg-white/10"
                style={{
                  backgroundColor: 'transparent',
                  color: '#F4F1EA',
                  border: '2px solid rgba(244,241,234,0.35)',
                }}
              >
                ALL 6 SHOWS
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
