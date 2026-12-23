import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SHOW_WORLDS } from '../data/content';

/**
 * /contact — "LET'S JAM TOGETHER" matching sweet-tape.com/contact
 * Gold paper header + cream rounded-top form + overlapping tilted yellow sticky note!
 */
export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    showType: SHOW_WORLDS[0].name,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="relative w-full min-h-screen paper-surface pt-28 sm:pt-36 pb-20 px-5 sm:px-8" style={{ backgroundColor: '#FFD400', color: '#14110E' }}>
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14 sm:mb-20">
          <span
            className="perf-tag mb-4"
            style={{ backgroundColor: '#14110E', color: '#FFD400', transform: 'rotate(-2deg)' }}
          >
            GET IN TOUCH
          </span>
          <h1
            className="font-poster text-[#14110E] m-0"
            style={{ fontSize: 'clamp(3.6rem, 11vw, 8.8rem)', lineHeight: 0.84 }}
          >
            LET&apos;S JAM <br /> TOGETHER
          </h1>
        </div>

        {/* Cream Rounded-Top Form Container with Overlapping Taped Sticky Note */}
        <div className="relative">
          {/* Tilted Yellow Sticky Note */}
          <motion.div
            initial={{ rotate: 8, y: -12, opacity: 0 }}
            animate={{ rotate: 4, y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="sticky-note-card relative sm:absolute sm:-top-14 sm:right-8 z-20 p-5 sm:w-64 rounded-sm mb-6 sm:mb-0 border border-black/15"
          >
            <span
              aria-hidden="true"
              className="tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 rotate-[-4deg]"
              style={{ backgroundColor: 'rgba(255, 107, 26, 0.72)' }}
            />
            <p className="font-body text-[0.65rem] font-extrabold uppercase tracking-[0.18em] opacity-65 m-0 mb-1">
              DIRECT BOOKING
            </p>
            <a
              href="mailto:bookings@beatgurus.org"
              className="font-poster text-xl text-[#14110E] hover:text-[#B80F3E] transition-colors block"
            >
              bookings@beatgurus.org
            </a>
            <p className="font-hand text-base m-0 mt-2">
              Bangalore, India — touring worldwide!
            </p>
          </motion.div>

          <div
            className="rounded-[34px] border-[3px] border-[#14110E] shadow-2xl p-7 sm:p-12 pt-10 sm:pt-16"
            style={{ backgroundColor: '#FDFBE8' }}
          >
            <div className="w-full mb-8" style={{ borderTop: '2.5px dotted rgba(20, 17, 14, 0.35)' }} />

            {submitted ? (
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="py-12 text-center"
              >
                <CheckCircle2 size={56} className="mx-auto text-[#0E5C38] mb-4" />
                <h2 className="font-poster text-4xl sm:text-5xl m-0 mb-3">
                  WE GOT THE BEAT!
                </h2>
                <p className="font-body text-base font-medium text-[#14110E]/75 max-w-md mx-auto">
                  Thanks {form.name || 'friend'}! This is the interactive preview inside <code>beat-new/</code> — wire it to your live <code>/api/contact</code> endpoint when ready.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-3 rounded-full font-poster text-lg border-2 border-[#14110E] bg-[#FFD400] cursor-pointer"
                >
                  SEND ANOTHER
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { key: 'name', label: 'YOUR NAME', placeholder: 'Rahul Sharma', required: true },
                  { key: 'company', label: 'COMPANY / EVENT', placeholder: 'Annual Summit / Wedding' },
                  { key: 'phone', label: 'PHONE NUMBER', placeholder: '+91 98XXX XXXXX' },
                  { key: 'email', label: 'EMAIL ADDRESS', placeholder: 'you@company.com', type: 'email', required: true },
                ].map((field) => (
                  <label key={field.key} className="flex flex-col gap-1.5">
                    <span className="font-body text-xs font-extrabold uppercase tracking-[0.16em]">
                      {field.label}
                    </span>
                    <input
                      type={field.type || 'text'}
                      required={field.required}
                      placeholder={field.placeholder}
                      value={form[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl font-body text-sm font-semibold border-2 border-[#14110E]/20 focus:border-[#14110E] outline-none transition-colors"
                      style={{ backgroundColor: '#EBE4C6', color: '#14110E' }}
                    />
                  </label>
                ))}

                <label className="sm:col-span-2 flex flex-col gap-1.5">
                  <span className="font-body text-xs font-extrabold uppercase tracking-[0.16em]">
                    SHOW FORMAT
                  </span>
                  <select
                    value={form.showType}
                    onChange={(e) => setForm({ ...form, showType: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl font-body text-sm font-semibold border-2 border-[#14110E]/20 focus:border-[#14110E] outline-none"
                    style={{ backgroundColor: '#EBE4C6', color: '#14110E' }}
                  >
                    {SHOW_WORLDS.map((w) => (
                      <option key={w.id} value={w.name}>
                        {w.name} ({w.lineup})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1.5">
                  <span className="font-body text-xs font-extrabold uppercase tracking-[0.16em]">
                    TELL US ABOUT YOUR CROWD &amp; DATE
                  </span>
                  <textarea
                    rows={4}
                    required
                    placeholder="City, date, audience size, indoor/outdoor, and vibe..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl font-body text-sm font-semibold border-2 border-[#14110E]/20 focus:border-[#14110E] outline-none resize-y"
                    style={{ backgroundColor: '#EBE4C6', color: '#14110E' }}
                  />
                </label>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-poster text-2xl tracking-wide border-2 border-[#14110E] bg-[#FFD400] text-[#14110E] shadow-[5px_5px_0_#14110E] cursor-pointer transition-transform hover:-translate-y-0.5"
                  >
                    SEND ENQUIRY <ArrowUpRight size={22} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
