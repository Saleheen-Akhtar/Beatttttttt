import React, { useState, useEffect, useRef, useMemo } from 'react';
import { services } from './Services';
import { showTypes } from '../data/showData';
import { getShows, getServices, getSiteSettings } from '../sanity/api';
import { WHATSAPP_BOOKING_URL } from '../lib/booking';
import VivHoverReveal from './VivHoverReveal';
import SiteFooter from './SiteFooter';

const SUBMIT_COOLDOWN_MS = 30000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = ({ navigate }) => {
  const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL || '/api/contact';
  const lastSubmitRef = useRef(0);

  const [dynamicShows, setDynamicShows] = useState(showTypes);
  const [dynamicServices, setDynamicServices] = useState(services);
  const [settings, setSettings] = useState(null);

  const [reveal, setReveal] = useState({ visible: false, image: '', x: 0, y: 0, bg: '#D3B6AA' });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    date: '',
    location: '',
    message: '',
    website: '',
  });
  const [status, setStatus] = useState({ loading: false, done: false, error: '' });

  useEffect(() => {
    let isMounted = true;
    getShows().then((res) => { if (isMounted && Array.isArray(res) && res.length > 0) setDynamicShows(res); });
    getServices(services).then((res) => { if (isMounted && Array.isArray(res) && res.length > 0) setDynamicServices(res); });
    getSiteSettings(null).then((res) => { if (isMounted && res) setSettings(res); });
    return () => { isMounted = false; };
  }, []);

  const validEventTitles = useMemo(
    () => Array.from(new Set([...dynamicServices.map((s) => s.title), ...dynamicShows.map((s) => s.title), 'Other'])),
    [dynamicServices, dynamicShows]
  );

  useEffect(() => {
    const parse = () => {
      const eventParam = new URLSearchParams(window.location.search).get('event');
      if (eventParam && validEventTitles.includes(eventParam)) {
        setFormData((p) => ({ ...p, eventType: eventParam }));
      }
    };
    parse();
    window.addEventListener('urlchange', parse);
    window.addEventListener('popstate', parse);
    return () => {
      window.removeEventListener('urlchange', parse);
      window.removeEventListener('popstate', parse);
    };
  }, [validEventTitles]);

  const handleChange = (e) => {
    if (status.error) setStatus((s) => ({ ...s, error: '' }));
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.loading) return;
    if (formData.website) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const eventType = formData.eventType.trim() || 'Other';
    const message = formData.message.trim() || `Enquiry for ${eventType}.`;

    if (!name || !EMAIL_REGEX.test(email)) {
      setStatus({ loading: false, done: false, error: 'Enter a valid name and email.' });
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) {
      setStatus({ loading: false, done: false, error: 'Please wait a moment before sending again.' });
      return;
    }

    setStatus({ loading: true, done: false, error: '' });
    lastSubmitRef.current = now;

    try {
      const res = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone: formData.phone.trim() || 'N/A',
          eventType,
          date: formData.date.trim() || 'N/A',
          location: formData.location.trim() || 'N/A',
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && (!json || json.success !== false)) {
        setStatus({ loading: false, done: true, error: '' });
        setFormData({ name: '', email: '', phone: '', eventType: '', date: '', location: '', message: '', website: '' });
      } else {
        setStatus({ loading: false, done: false, error: json?.message || 'Could not send enquiry.' });
      }
    } catch {
      setStatus({ loading: false, done: false, error: 'Network error. Message us on WhatsApp.' });
    }
  };

  const email = settings?.contactEmail || 'bookings@beatgurus.org';

  return (
    <>
      <section
        id="contact"
        className="bg-section relative w-full overflow-hidden bg-white text-black"
        style={{
          backgroundColor: '#ffffff',
          color: '#000000',
          padding: 'var(--space-5xl) 10px var(--space-3xl)',
        }}
        onMouseMove={(e) => {
          if (reveal.visible) setReveal((r) => ({ ...r, x: e.clientX, y: e.clientY }));
        }}
      >
        <div className="w-full px-2 sm:px-5">
          {/* Exact ViV /about asymmetric split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              <h2
                className="font-viv-serif m-0 text-black"
                style={{
                  fontSize: 'clamp(40px, 6.2vw, 92px)',
                  lineHeight: '100%',
                  fontWeight: 400,
                  textIndent: 'clamp(0px, 8vw, 110px)',
                }}
              >
                <span className="font-viv-it">Let’s</span> make{' '}
                <span className="font-viv-it">your</span> event{' '}
                <span className="font-viv-it">unforgettable.</span>
              </h2>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-6 font-viv-sans lg:pt-4">
              <div>
                <div className="text-[14px] font-medium text-[#5f5f5f] mb-1">Bookings</div>
                <a
                  href={`mailto:${email}`}
                  onMouseEnter={(e) =>
                    setReveal({
                      visible: true,
                      image: '/images/drum.webp',
                      x: e.clientX,
                      y: e.clientY,
                      bg: '#D3B6AA',
                    })
                  }
                  onMouseLeave={() => setReveal((r) => ({ ...r, visible: false }))}
                  className="viv-link text-[22px] sm:text-[24px] text-black"
                >
                  {email}
                </a>
              </div>

              <div>
                <div className="text-[14px] font-medium text-[#5f5f5f] mb-1">Direct</div>
                <a
                  href={WHATSAPP_BOOKING_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  onMouseEnter={(e) =>
                    setReveal({
                      visible: true,
                      image: '/images/gallery/75bd819e-bcf.webp',
                      x: e.clientX,
                      y: e.clientY,
                      bg: '#B4D0A7',
                    })
                  }
                  onMouseLeave={() => setReveal((r) => ({ ...r, visible: false }))}
                  className="viv-link text-[22px] sm:text-[24px] text-black"
                >
                  WhatsApp
                </a>
              </div>

              <div>
                <div className="text-[14px] font-medium text-[#5f5f5f] mb-1">Based in</div>
                <div className="text-[20px] text-black">Bangalore, India · Worldwide</div>
              </div>
            </div>
          </div>

          {/* Open Minimal Underline Enquiry Form */}
          <div className="mt-20 lg:pl-[9vw] max-w-[1020px]">
            {status.done ? (
              <div className="py-10 flex flex-col items-start gap-5 border-t border-black/15">
                <h3 className="font-viv-serif text-4xl sm:text-5xl text-black m-0">
                  Received. <span className="font-viv-it">We’ll reply within 24 hours.</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setStatus({ loading: false, done: false, error: '' })}
                  className="viv-btn"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
                  <input
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="minimal-field"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    className="minimal-field"
                  />
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone / WhatsApp (optional)"
                    className="minimal-field"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="minimal-field cursor-pointer"
                  >
                    <option value="">Show Format</option>
                    {validEventTitles.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  <input
                    name="date"
                    type="text"
                    value={formData.date}
                    onChange={handleChange}
                    placeholder="Event Date"
                    className="minimal-field"
                  />
                  <input
                    name="location"
                    type="text"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City / Venue"
                    className="minimal-field"
                  />
                </div>

                <textarea
                  name="message"
                  rows="2"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your event (optional)"
                  className="minimal-field resize-none"
                />

                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
                />

                <div className="flex flex-wrap items-center gap-6 pt-3">
                  <button
                    type="submit"
                    disabled={status.loading}
                    className="viv-btn viv-btn--dark px-9 py-4"
                    data-cursor-hover
                  >
                    {status.loading ? 'Sending...' : 'Send Enquiry'}
                  </button>
                  {status.error && (
                    <span role="alert" className="font-viv-sans text-[14px] text-black underline">
                      {status.error}
                    </span>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>

        <VivHoverReveal
          image={reveal.image}
          visible={reveal.visible}
          x={reveal.x}
          y={reveal.y}
          bgColor={reveal.bg}
        />
      </section>

      <SiteFooter navigate={navigate} settings={settings} />
    </>
  );
};

export default Contact;
