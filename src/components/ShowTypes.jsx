import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { showTypes as staticShows } from '../data/showData';
import { getShows } from '../sanity/api';
import { jumpToBooking } from '../lib/booking';

const ShowTypes = ({ navigate }) => {
  const circleRef = useRef(null);
  const wideRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [shows, setShows] = useState(staticShows);

  useEffect(() => {
    let isMounted = true;
    getShows().then((data) => {
      if (isMounted && Array.isArray(data) && data.length > 0) setShows(data);
    });
    return () => { isMounted = false; };
  }, []);

  const { scrollYProgress: circleProgress } = useScroll({
    target: circleRef,
    offset: ['start end', 'end start'],
  });
  const ringRotate = useTransform(useSpring(circleProgress, { stiffness: 90, damping: 24 }), [0, 1], [-24, 48]);

  const { scrollYProgress: wideProgress } = useScroll({
    target: wideRef,
    offset: ['start end', 'end start'],
  });
  const wideScale = useTransform(useSpring(wideProgress, { stiffness: 90, damping: 26 }), [0, 0.5, 1], [1.1, 1.0, 1.06]);

  const s1 = shows[0] || staticShows[0];
  const s2 = shows[1] || staticShows[1];
  const s3 = shows[2] || staticShows[2];

  const openShow = (e, slug) => {
    e.preventDefault();
    navigate(`/shows/${slug}`);
  };

  return (
    <section
      id="showtypes"
      className="bg-section relative w-full overflow-hidden"
      style={{
        backgroundColor: '#F7F4EE',
        color: '#11100E',
        padding: 'clamp(76px, 9vw, 132px) 0 clamp(88px, 11vw, 148px)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Bar */}
        <div className="flex items-end justify-between gap-4 pb-6 mb-16 sm:mb-20 border-b border-[#11100E]/15">
          <h2
            className="m-0 font-serif-display text-[#11100E]"
            style={{ fontSize: 'clamp(2.6rem, 5.2vw, 4.4rem)', lineHeight: 0.94 }}
          >
            Signature <span className="font-serif-it text-[#B86B19]">sets</span>
          </h2>
          <span className="index-tag">(03 Formats)</span>
        </div>

        <div className="flex flex-col gap-20 sm:gap-24 lg:gap-28">
          {/* 01 — Flute Fusion (Tall Portrait + Editorial Column) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-16 sm:pb-20 border-b border-[#11100E]/10">
            <div className="lg:col-span-5">
              <a
                href={`/shows/${s1.slug}`}
                onClick={(e) => openShow(e, s1.slug)}
                className="block aspect-[4/5] w-full overflow-hidden bg-[#E5DFD5] group"
                data-cursor-hover
              >
                <img
                  src={s1.heroImage}
                  alt={s1.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </a>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 flex flex-col items-start gap-5 pb-2">
              <span className="index-tag">01 / Vertical · {s1.duration || '45–90 min'}</span>
              <h3
                className="font-serif-display m-0 text-[#11100E]"
                style={{ fontSize: 'clamp(2.8rem, 5.6vw, 4.8rem)', lineHeight: 0.94 }}
              >
                {s1.title}
              </h3>
              <p className="font-body text-[1rem] leading-[1.6] text-[#655F56] m-0 max-w-md">
                {s1.cardDescription}
              </p>
              <div className="flex flex-wrap items-center gap-7 pt-2">
                <button
                  type="button"
                  onClick={(e) => jumpToBooking(e, s1.title)}
                  className="g-btn g-btn--solid"
                  data-cursor-hover
                >
                  <span>Book Set</span>
                  <ArrowUpRight size={14} strokeWidth={1.7} />
                </button>
                <a
                  href={`/shows/${s1.slug}`}
                  onClick={(e) => openShow(e, s1.slug)}
                  className="u-link u-link--always font-body text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-[#11100E]"
                >
                  Details
                </a>
              </div>
            </div>
          </div>

          {/* 02 — Drum Circle (Circular Geometry + Orbit Accent) */}
          <div
            ref={circleRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-16 sm:pb-20 border-b border-[#11100E]/10"
          >
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col items-start gap-5">
              <span className="index-tag">02 / Circle · {s2.duration || '30–75 min'}</span>
              <h3
                className="font-serif-display m-0 text-[#11100E]"
                style={{ fontSize: 'clamp(2.8rem, 5.6vw, 4.8rem)', lineHeight: 0.94 }}
              >
                {s2.title}
              </h3>
              <p className="font-body text-[1rem] leading-[1.6] text-[#655F56] m-0 max-w-md">
                {s2.cardDescription}
              </p>
              <div className="flex flex-wrap items-center gap-7 pt-2">
                <button
                  type="button"
                  onClick={(e) => jumpToBooking(e, s2.title)}
                  className="g-btn g-btn--solid"
                  data-cursor-hover
                >
                  <span>Book Circle</span>
                  <ArrowUpRight size={14} strokeWidth={1.7} />
                </button>
                <a
                  href={`/shows/${s2.slug}`}
                  onClick={(e) => openShow(e, s2.slug)}
                  className="u-link u-link--always font-body text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-[#11100E]"
                >
                  Details
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative w-[290px] h-[290px] sm:w-[400px] sm:h-[400px] lg:w-[460px] lg:h-[460px] flex items-center justify-center">
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 400 400"
                  style={prefersReducedMotion ? undefined : { rotate: ringRotate }}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <circle cx="200" cy="200" r="196" fill="none" stroke="rgba(17,16,14,0.18)" strokeWidth="1" />
                  <circle cx="200" cy="4" r="3.5" fill="#B86B19" />
                  <circle cx="200" cy="396" r="2.5" fill="#11100E" />
                </motion.svg>

                <a
                  href={`/shows/${s2.slug}`}
                  onClick={(e) => openShow(e, s2.slug)}
                  className="w-[84%] h-[84%] rounded-full overflow-hidden block bg-[#E5DFD5] group"
                  data-cursor-hover
                >
                  <img
                    src={s2.heroImage}
                    alt={s2.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* 03 — DJ × Percussion (Cinema Wide Format) */}
          <div ref={wideRef} className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="index-tag">03 / Wide · {s3.duration || '60–120 min'}</span>
                <h3
                  className="font-serif-display m-0 text-[#11100E]"
                  style={{ fontSize: 'clamp(2.8rem, 5.4vw, 4.6rem)', lineHeight: 0.94 }}
                >
                  {s3.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-7">
                <button
                  type="button"
                  onClick={(e) => jumpToBooking(e, s3.title)}
                  className="g-btn g-btn--solid"
                  data-cursor-hover
                >
                  <span>Book Set</span>
                  <ArrowUpRight size={14} strokeWidth={1.7} />
                </button>
                <a
                  href={`/shows/${s3.slug}`}
                  onClick={(e) => openShow(e, s3.slug)}
                  className="u-link u-link--always font-body text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-[#11100E]"
                >
                  Details
                </a>
              </div>
            </div>

            <a
              href={`/shows/${s3.slug}`}
              onClick={(e) => openShow(e, s3.slug)}
              className="relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden bg-[#11100E] block"
              data-cursor-hover
            >
              <motion.img
                src={s3.heroImage}
                alt={s3.title}
                loading="lazy"
                style={prefersReducedMotion ? undefined : { scale: wideScale, willChange: 'transform' }}
                className="w-full h-full object-cover"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowTypes;
