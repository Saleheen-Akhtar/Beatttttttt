import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Heart, Star } from 'lucide-react';
import { getTestimonials, getSiteSettings } from '../sanity/api';

const GOOGLE_REVIEW_FALLBACK = 'https://maps.app.goo.gl/U3CVeMZm7xq5gdw96';

// Visual slot palette matching the exact beloved Crowd Love 2-row asymmetric bento (7+5, 5+7)
const BENTO_SLOTS = [
  {
    span: 'lg:col-span-7',
    bg: '#F5F1EC',
    ink: '#141210',
    muted: 'rgba(20, 18, 16, 0.62)',
    pillBg: '#E5B800',
    pillInk: '#141210',
    starColor: '#141210',
    tilt: -1.1,
    heartAccent: '#C23B2B',
  },
  {
    span: 'lg:col-span-5',
    bg: '#141210',
    ink: '#F5F1EC',
    muted: 'rgba(245, 241, 236, 0.65)',
    pillBg: '#E5B800',
    pillInk: '#141210',
    starColor: '#E5B800',
    tilt: 1.3,
    heartAccent: '#E5B800',
  },
  {
    span: 'lg:col-span-5',
    bg: '#EFE1DA',
    ink: '#141210',
    muted: 'rgba(20, 18, 16, 0.65)',
    pillBg: '#141210',
    pillInk: '#E5B800',
    starColor: '#141210',
    tilt: 0.9,
    heartAccent: '#C23B2B',
  },
  {
    span: 'lg:col-span-7',
    bg: '#E5B800',
    ink: '#141210',
    muted: 'rgba(20, 18, 16, 0.72)',
    pillBg: '#141210',
    pillInk: '#F5F1EC',
    starColor: '#141210',
    tilt: -0.9,
    heartAccent: '#141210',
  },
];

const defaultTestimonials = [
  {
    _id: 't-4',
    text: 'The BBC World Awards performance was breathtaking. Warmth and energy that made the whole evening unforgettable.',
    name: 'BBC World Travel Awards',
    role: 'International Gala',
    image: '/images/gallery/ce35c80c-66a.webp',
    signoff: '— With gratitude, Awards Team',
  },
  {
    _id: 't-1',
    text: 'Delegates were out of their seats in minutes. Pure live electricity from the very first beat.',
    name: 'Tech Summit Organizers',
    role: 'Corporate Stage',
    image: '/images/gallery/ffaf31f2-1ca.webp',
    signoff: '— Unforgettable opener',
  },
  {
    _id: 't-2',
    text: 'Their Djembe beats became the literal heartbeat of our sangeet — everyone was still talking about it weeks later.',
    name: 'Priya & Rahul',
    role: 'Wedding & Sangeet',
    image: '/images/gallery/992f5185-be3.webp',
    signoff: '— Best night of our lives',
  },
  {
    _id: 't-5',
    text: 'The entire festival field was jumping within two minutes of the opening hit.',
    name: 'Global Music Fest',
    role: 'Festival Mainstage',
    image: '/images/gallery/3ea36c7c-be3.webp',
    signoff: '— Pure crowd love',
  },
  {
    _id: 't-3',
    text: "A powerhouse of rhythm! They don't just play drums, they command the stage. The raw energy is something you have to experience live.",
    name: 'Music Magazine',
    role: 'Editorial Review',
    image: '/images/gallery/f2f6f379-b6e.webp',
    signoff: '— Five stars, hands down',
  },
  {
    _id: 't-6',
    text: 'Booking Beat Gurus was the best decision we made for our gala. The didgeridoo and djembe created an atmosphere of pure magic.',
    name: 'Annual Charity Gala',
    role: 'Event Coordinators',
    image: '/images/gallery/75bd819e-bcf.webp',
    signoff: '— Standing ovation all night',
  },
  {
    _id: 't-7',
    text: 'Pure acoustic brilliance. In a world full of digital tracks, their live percussion brings a desperately needed raw and authentic vibe.',
    name: 'Sound & Stage',
    role: 'Music Critics',
    image: '/images/gallery/bc28a5e8-d18.webp',
    signoff: '— Real drums, real soul',
  },
  {
    _id: 't-8',
    text: 'They seamlessly blended traditional Indian percussion with African beats. Our corporate retreat was completely transformed.',
    name: 'Global Tech Corp',
    role: 'HR Director',
    image: '/images/gallery/gather-groove.webp',
    signoff: '— Best team night ever',
  },
  {
    _id: 't-9',
    text: 'From the dramatic entrances to the high energy drum battles, Beat Gurus delivered an interactive and mesmerizing experience for everyone.',
    name: 'Cultural Arts Society',
    role: 'Event Director',
    image: '/images/drum.webp',
    signoff: '— Every guest joined in',
  },
];

const FALLBACK_IMAGES = [
  '/images/gallery/ce35c80c-66a.webp',
  '/images/gallery/ffaf31f2-1ca.webp',
  '/images/gallery/992f5185-be3.webp',
  '/images/gallery/3ea36c7c-be3.webp',
  '/images/gallery/f2f6f379-b6e.webp',
];

const PER_PAGE = 4;
const EASE_WARM = [0.22, 1, 0.36, 1];

const Testimonials = () => {
  const prefersReducedMotion = useReducedMotion();
  const [allReviews, setAllReviews] = useState(defaultTestimonials);
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [loved, setLoved] = useState({});
  const [googleUrl, setGoogleUrl] = useState(GOOGLE_REVIEW_FALLBACK);

  useEffect(() => {
    let isMounted = true;
    getTestimonials(defaultTestimonials).then((res) => {
      if (isMounted && Array.isArray(res) && res.length > 0) {
        const merged = res.map((item, i) => {
          const fb = defaultTestimonials[i % defaultTestimonials.length];
          return {
            ...fb,
            ...item,
            image: item.image || fb.image || FALLBACK_IMAGES[i % FALLBACK_IMAGES.length],
            signoff: item.signoff || fb.signoff || '— With gratitude',
          };
        });
        setAllReviews(merged);
        setPage(0);
      }
    });
    getSiteSettings(null).then((res) => {
      if (isMounted && res?.googleReviewUrl) {
        setGoogleUrl(res.googleReviewUrl);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(allReviews.length / PER_PAGE));

  const visibleItems = useMemo(() => {
    const start = page * PER_PAGE;
    return allReviews.slice(start, start + PER_PAGE).map((item, i) => ({
      ...item,
      slot: BENTO_SLOTS[i % BENTO_SLOTS.length],
    }));
  }, [allReviews, page]);

  const toggleLove = (id) => {
    setLoved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const goPage = (nextPage) => {
    const wrapped = (nextPage + totalPages) % totalPages;
    setDirection(nextPage >= page ? 1 : -1);
    setPage(wrapped);
  };

  const showClosingNote = visibleItems.length === 1;

  return (
    <section
      id="testimonials"
      aria-labelledby="crowd-love-heading"
      className="bg-section relative w-full overflow-hidden bg-white text-black"
      style={{
        backgroundColor: '#ffffff',
        color: '#141210',
        padding: 'clamp(88px, 12vh, 152px) 0',
      }}
    >
      {/* Subtle warm cream aura so the notes feel sunlit and inviting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78vw] max-w-[1000px] h-[520px] rounded-full opacity-50"
        style={{
          background: 'radial-gradient(ellipse at center, #F5F1EC 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-7 lg:px-10">
        {/* Heartfelt Header + Slider Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-16">
          <div>
            <h2
              id="crowd-love-heading"
              className="m-0 flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 select-none"
            >
              <span
                className="font-viv-serif text-[#141210] leading-[0.95]"
                style={{ fontSize: 'clamp(3.2rem, 7vw, 6.4rem)', letterSpacing: '-0.025em' }}
              >
                Crowd
              </span>
              <span
                className="font-viv-it leading-[1.04]"
                style={{
                  color: '#E5B800',
                  WebkitTextStroke: '1.3px #141210',
                  paintOrder: 'stroke fill',
                  paddingRight: '0.06em',
                  fontSize: 'clamp(3.5rem, 7.6vw, 7rem)',
                  letterSpacing: '-0.02em',
                }}
              >
                love.
              </span>
            </h2>
            <p className="font-hand text-[22px] sm:text-[26px] text-[#141210]/70 m-0 mt-2 leading-snug">
              real words from real rooms — thank you for moving with us.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Rounded Slider Controls */}
            {totalPages > 1 && (
              <div
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F1EC] border border-black/10 p-1.5"
                style={{ boxShadow: '0 6px 20px rgba(20, 18, 16, 0.05)' }}
                aria-label="Review pages"
              >
                <button
                  type="button"
                  onClick={() => goPage(page - 1)}
                  aria-label="Previous reviews"
                  className="w-10 h-10 rounded-full bg-white text-[#141210] border border-black/10 flex items-center justify-center hover:bg-[#141210] hover:text-[#E5B800] transition-colors cursor-pointer"
                  data-cursor-hover
                >
                  <ChevronLeft size={17} strokeWidth={1.8} />
                </button>

                <div className="flex items-center gap-1 px-1">
                  {Array.from({ length: totalPages }).map((_, pIdx) => {
                    const isCurrent = pIdx === page;
                    return (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() => goPage(pIdx)}
                        aria-label={`Show review set ${pIdx + 1} of ${totalPages}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className={`h-8 rounded-full font-viv-sans text-[12px] font-bold border-0 cursor-pointer transition-all duration-200 tabular-nums ${
                          isCurrent
                            ? 'bg-[#141210] text-[#E5B800] px-3.5'
                            : 'bg-transparent text-[#141210]/60 hover:text-[#141210] px-2.5'
                        }`}
                        data-cursor-hover
                      >
                        {String(pIdx + 1).padStart(2, '0')}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => goPage(page + 1)}
                  aria-label="Next reviews"
                  className="w-10 h-10 rounded-full bg-[#141210] text-[#E5B800] border-0 flex items-center justify-center hover:bg-[#E5B800] hover:text-[#141210] transition-colors cursor-pointer"
                  data-cursor-hover
                >
                  <ChevronRight size={17} strokeWidth={1.8} />
                </button>
              </div>
            )}

            <a
              href={googleUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F5F1EC] border border-black/10 px-5 py-3 font-viv-sans text-[13px] font-semibold text-[#141210] hover:bg-[#141210] hover:text-[#E5B800] transition-colors duration-300 w-fit"
              style={{ boxShadow: '0 6px 20px rgba(20, 18, 16, 0.06)' }}
              data-cursor-hover
            >
              <Heart size={14} fill="#E5B800" stroke="#141210" strokeWidth={1.6} />
              <span>Read Google Reviews</span>
              <ArrowUpRight size={14} strokeWidth={1.8} />
            </a>
          </div>
        </div>

        {/* Exact Beloved 2-Row Bento Slider of Tactile Rounded Love Notes */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: direction > 0 ? 40 : -40 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: direction > 0 ? -40 : 40 }
            }
            transition={{ duration: 0.4, ease: EASE_WARM }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch"
          >
            {visibleItems.map((item, idx) => {
              const id = item._id || `${page}-${idx}`;
              const isLoved = !!loved[id];
              const slot = item.slot;
              const isDark = slot.bg === '#141210';

              return (
                <motion.article
                  key={id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 18, rotate: slot.tilt * 1.3 }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    rotate: prefersReducedMotion ? 0 : slot.tilt,
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: 0, y: -6, scale: 1.01 }
                  }
                  transition={{ duration: 0.45, ease: EASE_WARM, delay: idx * 0.04 }}
                  className={`${slot.span} relative rounded-[28px] p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-7 border`}
                  style={{
                    backgroundColor: slot.bg,
                    color: slot.ink,
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(20,18,16,0.09)',
                    boxShadow: isDark
                      ? '0 22px 50px rgba(20, 18, 16, 0.22)'
                      : '0 16px 40px rgba(20, 18, 16, 0.07)',
                  }}
                >
                  {/* Top row: Role pill + 5 warm stars + interactive Heart button */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="rounded-full px-3.5 py-1 font-viv-sans text-[11px] font-bold uppercase tracking-[0.08em]"
                        style={{ backgroundColor: slot.pillBg, color: slot.pillInk }}
                      >
                        {item.role}
                      </span>

                      <span className="inline-flex items-center gap-0.5" aria-label="5 stars">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star
                            key={s}
                            size={12}
                            fill={slot.starColor}
                            stroke={slot.starColor}
                          />
                        ))}
                      </span>
                    </div>

                    {/* Interactive Heart Reaction Pill */}
                    <motion.button
                      type="button"
                      onClick={() => toggleLove(id)}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.85 }}
                      aria-pressed={isLoved}
                      aria-label={isLoved ? `Unlove review from ${item.name}` : `Love review from ${item.name}`}
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 border cursor-pointer font-viv-sans text-[12px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      style={{
                        backgroundColor: isDark
                          ? isLoved
                            ? 'rgba(229,184,0,0.2)'
                            : 'rgba(255,255,255,0.08)'
                          : isLoved
                          ? 'rgba(255,255,255,0.92)'
                          : 'rgba(255,255,255,0.55)',
                        borderColor: isDark
                          ? 'rgba(255,255,255,0.18)'
                          : 'rgba(20,18,16,0.12)',
                        color: slot.ink,
                      }}
                      data-cursor-hover
                    >
                      <Heart
                        size={13}
                        strokeWidth={1.8}
                        fill={isLoved ? slot.heartAccent : 'none'}
                        stroke={isLoved ? slot.heartAccent : slot.ink}
                      />
                      <span>{isLoved ? 'Loved' : 'Love'}</span>
                    </motion.button>
                  </div>

                  {/* Heartfelt Editorial Quote + Handwritten Note */}
                  <div className="flex flex-col gap-3">
                    <blockquote className="m-0">
                      <p
                        className="font-viv-it m-0"
                        style={{
                          color: slot.ink,
                          fontSize:
                            slot.span === 'lg:col-span-7'
                              ? 'clamp(28px, 3vw, 44px)'
                              : 'clamp(24px, 2.3vw, 34px)',
                          lineHeight: 1.14,
                          letterSpacing: '-0.015em',
                        }}
                      >
                        “{item.text}”
                      </p>
                    </blockquote>

                    <span
                      className="font-hand text-[19px] sm:text-[21px] leading-tight"
                      style={{ color: slot.muted }}
                    >
                      {item.signoff}
                    </span>
                  </div>

                  {/* Client Portrait & Name */}
                  <div
                    className="pt-5 flex items-center gap-3.5"
                    style={{
                      borderTop: isDark
                        ? '1px solid rgba(255,255,255,0.12)'
                        : '1px solid rgba(20,18,16,0.1)',
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2"
                      style={{ borderColor: isDark ? '#E5B800' : '#FFFFFF' }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="eager"
                        className="w-full h-full object-cover block"
                      />
                    </div>
                    <div className="min-w-0">
                      <div
                        className="font-viv-sans text-[16px] sm:text-[17px] font-semibold truncate"
                        style={{ color: slot.ink }}
                      >
                        {item.name}
                      </div>
                      <div
                        className="font-viv-sans text-[13px]"
                        style={{ color: slot.muted }}
                      >
                        Live Performance · {item.role}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}

            {/* Balanced companion note on the final single-review page */}
            {showClosingNote && (
              <motion.div
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, rotate: 1.6 }
                }
                animate={{ opacity: 1, y: 0, rotate: prefersReducedMotion ? 0 : 1.1 }}
                whileHover={
                  prefersReducedMotion ? undefined : { rotate: 0, y: -6, scale: 1.01 }
                }
                transition={{ duration: 0.45, ease: EASE_WARM, delay: 0.05 }}
                className="lg:col-span-5 rounded-[28px] p-7 sm:p-9 lg:p-10 bg-[#141210] text-[#F5F1EC] border border-white/10 flex flex-col justify-between gap-7"
                style={{ boxShadow: '0 22px 50px rgba(20, 18, 16, 0.22)' }}
              >
                <span className="w-fit rounded-full bg-[#E5B800] text-[#141210] px-3.5 py-1 font-viv-sans text-[11px] font-bold uppercase tracking-[0.08em]">
                  Your Story Next
                </span>
                <div>
                  <p
                    className="m-0 font-viv-it text-[#F5F1EC]"
                    style={{ fontSize: 'clamp(28px, 2.8vw, 40px)', lineHeight: 1.12 }}
                  >
                    Seen Beat Gurus live? Leave a note for the next crowd.
                  </p>
                  <p className="m-0 mt-3 font-hand text-[21px] text-[#E5B800]">
                    — we read every single review.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  <a
                    href={googleUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-[12px] bg-[#E5B800] text-[#141210] px-5 py-3 font-viv-sans text-[13px] font-semibold hover:bg-white transition-colors"
                    data-cursor-hover
                  >
                    <span>Write a Review</span>
                    <ArrowUpRight size={14} strokeWidth={1.8} />
                  </a>
                  <button
                    type="button"
                    onClick={() => goPage(0)}
                    className="inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 text-white border border-white/20 px-5 py-3 font-viv-sans text-[13px] font-semibold hover:bg-white hover:text-[#141210] transition-colors cursor-pointer"
                    data-cursor-hover
                  >
                    <span>Back to First</span>
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Warm Invitation Bar with Quick "More Reviews" Toggle */}
        <div
          className="mt-10 sm:mt-12 rounded-[22px] px-6 sm:px-8 py-5 border border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ backgroundColor: '#F5F1EC' }}
        >
          <p className="m-0 font-viv-sans text-[15px] text-[#141210]">
            Showing{' '}
            <strong className="tabular-nums">
              {page * PER_PAGE + 1}–{Math.min((page + 1) * PER_PAGE, allReviews.length)}
            </strong>{' '}
            of <strong className="tabular-nums">{allReviews.length}</strong> crowd notes{' '}
            <span className="font-hand text-[20px] ml-1 text-[#141210]/80">
              share the love with us!
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {totalPages > 1 && (
              <button
                type="button"
                onClick={() => goPage(page + 1)}
                className="inline-flex items-center gap-1.5 rounded-[12px] bg-[#E5B800] border-0 px-5 py-2.5 font-viv-sans text-[13px] font-semibold text-[#141210] hover:bg-[#141210] hover:text-[#E5B800] transition-colors cursor-pointer"
                data-cursor-hover
              >
                <span>{page + 1 < totalPages ? 'See More Reviews' : 'Back to Reviews 1–4'}</span>
                <ChevronRight size={15} strokeWidth={2} />
              </button>
            )}
            <a
              href={googleUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-[12px] bg-white border border-black/15 px-5 py-2.5 font-viv-sans text-[13px] font-semibold text-[#141210] hover:bg-[#141210] hover:text-[#E5B800] transition-colors"
              data-cursor-hover
            >
              <span>Leave a Review</span>
              <ArrowUpRight size={14} strokeWidth={1.8} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-[12px] bg-[#141210] px-5 py-2.5 font-viv-sans text-[13px] font-semibold text-white hover:bg-[#E5B800] hover:text-[#141210] transition-colors"
              data-cursor-hover
            >
              <span>Book Your Night</span>
              <ArrowUpRight size={14} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
