import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { getFaqs } from '../sanity/api';

const defaultFaqs = [
  { _id: '1', question: 'How do we book a date?', answer: 'Submit your date and city below. We reply within 24 hours with availability and a quote.' },
  { _id: '2', question: 'What kind of events do you play at?', answer: 'We perform at music festivals, corporate galas, luxury weddings, private parties, and cultural shows — scaling from intimate acoustic rooms to full interactive stage productions.' },
  { _id: '3', question: 'How is pricing calculated?', answer: 'Based on lineup size, duration, and travel.' },
  { _id: '4', question: 'Do you travel internationally?', answer: 'Yes — across India and worldwide.' },
  { _id: '5', question: 'What sound gear is needed?', answer: 'Unplugged for small rooms; standard percussion mics and monitors for large venues.' },
  { _id: '6', question: 'Can you customize the set?', answer: 'Yes — custom entrances, drum battles, or DJ pairings tailored to your event.' },
];

const FAQ = () => {
  const prefersReducedMotion = useReducedMotion();
  const [faqs, setFaqs] = useState(defaultFaqs);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let isMounted = true;
    getFaqs(defaultFaqs).then((res) => {
      if (isMounted && Array.isArray(res) && res.length > 0) setFaqs(res);
    });
    return () => { isMounted = false; };
  }, []);

  return (
    <section
      id="faq"
      className="bg-section relative w-full overflow-hidden bg-white text-black"
      style={{
        backgroundColor: '#ffffff',
        color: '#000000',
        padding: 'clamp(72px, 12vh, 140px) 10px',
      }}
    >
      <div className="w-full px-2 sm:px-5 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4">
          <h2
            className="font-viv-serif m-0 text-black"
            style={{ fontSize: 'clamp(36px, 4.4vw, 64px)', lineHeight: '100%' }}
          >
            Info
          </h2>
        </div>

        <div className="lg:col-span-8 border-t border-black/15">
          {faqs.map((faq, idx) => {
            const isOpen = active === idx;
            return (
              <div key={faq._id || idx} className="border-b border-black/15">
                <button
                  type="button"
                  onClick={() => setActive(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="group w-full py-6 bg-transparent border-0 flex items-center justify-between gap-6 text-left cursor-pointer"
                  data-cursor-hover
                >
                  <span className="font-viv-sans text-[20px] sm:text-[24px] font-normal text-black leading-snug">
                    {faq.question}
                  </span>
                  <Plus
                    size={20}
                    strokeWidth={1.3}
                    className="shrink-0 transition-transform duration-500 text-black"
                    style={{
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    }}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="font-viv-sans text-[16px] leading-relaxed text-[#5f5f5f] pb-6 max-w-[640px] m-0">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
