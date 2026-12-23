import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_CHAPTERS } from '../data/content';
import { ArcBiteBottom } from '../components/CurveDivider';

/**
 * /about — "25 YEARS / ONE SHARED BEAT" matching sweet-tape.com/about stadium-pill rows
 */
export function AboutPage({ navigate }) {
  return (
    <main className="relative w-full min-h-screen" style={{ backgroundColor: '#F4F1EA', color: '#14110E' }}>
      <section className="relative w-full paper-surface pt-28 sm:pt-36 pb-16 px-5 sm:px-8 text-center" style={{ backgroundColor: '#FFD400' }}>
        <span className="perf-tag mb-4" style={{ backgroundColor: '#14110E', color: '#FFD400', transform: 'rotate(-2deg)' }}>
          EST. 1999 • BENGALURU
        </span>
        <h1
          className="font-poster text-[#14110E] m-0"
          style={{ fontSize: 'clamp(3.6rem, 11vw, 9.5rem)', lineHeight: 0.82 }}
        >
          25 YEARS. <br /> ONE SHARED BEAT.
        </h1>
        <p className="font-body text-base sm:text-xl font-semibold max-w-2xl mx-auto mt-6 text-[#14110E]/85">
          More rhythm, more heart, and zero backing tracks — founded by Ganesh Govindswamy and kept alive by a powerhouse tribe of acoustic musicians.
        </p>
      </section>

      <ArcBiteBottom topColor="#FFD400" bottomColor="#F4F1EA" />

      {/* 01 / 02 / 03 Stadium-Pill Storytelling Rows */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 sm:py-24 flex flex-col gap-12">
        {ABOUT_CHAPTERS.map((ch, i) => (
          <motion.div
            key={ch.num}
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Dark Rounded Pill Copy Block */}
            <div
              className={`lg:col-span-7 rounded-[42px] p-8 sm:p-12 border-[3px] border-[#14110E] shadow-xl flex flex-col justify-between ${
                i % 2 === 1 ? 'lg:order-2' : ''
              }`}
              style={{ backgroundColor: '#14110E', color: '#F4F1EA' }}
            >
              <div className="flex items-center justify-between mb-6">
                <span
                  className="w-12 h-12 rounded-full flex items-center justify-center font-poster text-xl border-2 border-[#14110E]"
                  style={{ backgroundColor: ch.accent, color: ch.accent === '#0E5C38' ? '#F4F1EA' : '#14110E' }}
                >
                  {ch.num}
                </span>
                <span className="font-hand text-xl text-[#FFD400]">chapter {ch.num}</span>
              </div>
              <h2 className="font-poster text-4xl sm:text-5xl md:text-6xl leading-[0.88] text-[#FFD400] m-0 mb-4">
                {ch.title}
              </h2>
              <p className="font-body text-base sm:text-lg font-medium text-[#F4F1EA]/85 leading-relaxed m-0">
                {ch.desc}
              </p>
            </div>

            {/* Rounded Pill Photo Block */}
            <div
              className={`lg:col-span-5 rounded-[42px] overflow-hidden border-[3px] border-[#14110E] shadow-xl min-h-[280px] ${
                i % 2 === 1 ? 'lg:order-1' : ''
              }`}
            >
              <img src={ch.image} alt={ch.title} className="w-full h-full object-cover" />
            </div>
          </motion.div>
        ))}

        <div className="text-center pt-10">
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full font-poster text-2xl border-2 border-[#14110E] bg-[#FFD400] text-[#14110E] shadow-[6px_6px_0_#14110E] cursor-pointer hover:-translate-y-1 transition-transform"
          >
            BRING US TO YOUR STAGE <ArrowUpRight size={22} />
          </button>
        </div>
      </section>
    </main>
  );
}
