import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRESS_CLIPPINGS } from '../data/content';

/**
 * /press — "WHAT'S ROLLING" newspaper archive matching sweet-tape.com/news
 * with interactive category filters + zoomable full-cutout reader!
 */
export function PressPage() {
  const [filter, setFilter] = useState('ALL');
  const [readerIdx, setReaderIdx] = useState(null);
  const [zoom, setZoom] = useState(1);

  const counts = useMemo(
    () => ({
      ALL: PRESS_CLIPPINGS.length,
      PRESS: PRESS_CLIPPINGS.filter((c) => c.category === 'PRESS').length,
      EVENT: PRESS_CLIPPINGS.filter((c) => c.category === 'EVENT').length,
    }),
    []
  );

  const filtered = useMemo(
    () => (filter === 'ALL' ? PRESS_CLIPPINGS : PRESS_CLIPPINGS.filter((c) => c.category === filter)),
    [filter]
  );

  const activeClip = readerIdx !== null ? filtered[readerIdx] : null;

  return (
    <main className="relative w-full min-h-screen" style={{ backgroundColor: '#F4F1EA', color: '#14110E' }}>
      {/* Dark top banner matching SweetTape /news */}
      <section className="relative w-full paper-surface-dark pt-28 sm:pt-36 pb-16 px-5 sm:px-8 text-center" style={{ backgroundColor: '#14110E', color: '#F4F1EA' }}>
        <span className="perf-tag mb-4" style={{ backgroundColor: '#FFD400', color: '#14110E', transform: 'rotate(-1.8deg)' }}>
          PRESS ARCHIVE &amp; CLIPPINGS
        </span>
        <h1
          className="font-poster text-[#FFD400] m-0"
          style={{ fontSize: 'clamp(3.6rem, 11vw, 9.2rem)', lineHeight: 0.84 }}
        >
          WHAT&apos;S ROLLING
        </h1>
        <p className="font-body text-sm sm:text-base font-medium text-[#F4F1EA]/75 max-w-lg mx-auto mt-4">
          Real print headlines, front-page profiles, and festival moments. Click any cutout to zoom in and read.
        </p>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          {['ALL', 'PRESS', 'EVENT'].map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setReaderIdx(null);
                }}
                className="perf-tag cursor-pointer border-0 transition-transform hover:scale-105"
                style={{
                  backgroundColor: active ? '#FFD400' : '#26211C',
                  color: active ? '#14110E' : '#F4F1EA',
                }}
              >
                {cat} ({String(counts[cat]).padStart(2, '0')})
              </button>
            );
          })}
        </div>
      </section>

      {/* Uncropped Cutout Masonry Wall */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8">
          {filtered.map((clip, i) => (
            <motion.article
              key={clip.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              style={{ breakInside: 'avoid', marginBottom: '2rem' }}
            >
              <button
                type="button"
                onClick={() => {
                  setReaderIdx(i);
                  setZoom(1);
                }}
                className="group relative w-full text-left p-4 rounded-xl bg-[#FFFCF7] border-2 border-[#14110E] shadow-[6px_6px_0_#14110E] cursor-pointer transition-transform hover:-translate-y-1.5"
              >
                <span
                  aria-hidden="true"
                  className="tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 z-20"
                  style={{ backgroundColor: clip.tapeColor }}
                />
                <div className="flex items-center justify-between text-[0.65rem] font-extrabold uppercase tracking-[0.14em] mb-2 pb-2 border-b border-black/15">
                  <span className="text-[#B80F3E]">{clip.outlet}</span>
                  <span className="opacity-60">{clip.category}</span>
                </div>
                <div className="overflow-hidden rounded-md bg-[#EAE4D8] border border-black/10 mb-3">
                  <img
                    src={clip.image}
                    alt={clip.title}
                    loading="lazy"
                    className="w-full h-auto block object-contain max-h-[420px] mx-auto"
                  />
                </div>
                <h2 className="font-poster text-2xl leading-[0.95] m-0 mb-1.5 text-[#14110E]">
                  {clip.title}
                </h2>
                <p className="font-body text-[0.72rem] font-extrabold uppercase tracking-[0.1em] text-[#B80F3E] m-0 mb-2">
                  {clip.date}
                </p>
                <p className="font-body text-sm font-medium text-[#14110E]/75 m-0 leading-snug">
                  {clip.summary}
                </p>
              </button>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Zoomable Article Reader */}
      <AnimatePresence>
        {activeClip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9000] bg-black/92 backdrop-blur-md flex flex-col"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/15 text-[#F4F1EA]">
              <span className="font-poster text-xl text-[#FFD400]">{activeClip.outlet}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, z - 0.5))}
                  className="w-9 h-9 rounded-full bg-white/10 text-white border-0 flex items-center justify-center cursor-pointer"
                  aria-label="Zoom out"
                >
                  <ZoomOut size={16} />
                </button>
                <span className="font-body text-xs font-bold w-12 text-center">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, z + 0.5))}
                  className="w-9 h-9 rounded-full bg-white/10 text-white border-0 flex items-center justify-center cursor-pointer"
                  aria-label="Zoom in"
                >
                  <ZoomIn size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setReaderIdx(null)}
                  className="ml-2 w-9 h-9 rounded-full bg-[#FFD400] text-[#14110E] border-0 flex items-center justify-center cursor-pointer"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto flex justify-center p-6">
              <img
                src={activeClip.image}
                alt={activeClip.title}
                onClick={() => setZoom((z) => (z >= 2 ? 1 : z + 0.5))}
                className="block rounded-sm shadow-2xl bg-white"
                style={{
                  width: zoom === 1 ? 'auto' : `${zoom * 75}vw`,
                  maxWidth: zoom === 1 ? '100%' : 'none',
                  maxHeight: zoom === 1 ? 'calc(100vh - 180px)' : 'none',
                  cursor: zoom >= 2 ? 'zoom-out' : 'zoom-in',
                }}
              />
            </div>

            <div className="flex items-center justify-between px-5 py-4 bg-[#14110E] border-t border-white/15 text-[#F4F1EA]">
              <p className="font-poster text-lg m-0 truncate">{activeClip.title}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setReaderIdx((r) => (r - 1 + filtered.length) % filtered.length);
                    setZoom(1);
                  }}
                  className="px-3 py-2 rounded-full bg-white/10 text-white border-0 cursor-pointer flex items-center gap-1 font-body text-xs font-bold"
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReaderIdx((r) => (r + 1) % filtered.length);
                    setZoom(1);
                  }}
                  className="px-3 py-2 rounded-full bg-white/10 text-white border-0 cursor-pointer flex items-center gap-1 font-body text-xs font-bold"
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
