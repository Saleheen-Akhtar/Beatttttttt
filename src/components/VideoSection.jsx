import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { getSiteSettings } from '../sanity/api';

const VideoSection = () => {
  const [playing, setPlaying] = useState(false);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    let isMounted = true;
    getSiteSettings(null).then((res) => {
      if (isMounted && res) setSettings(res);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const videoId = settings?.youtubeEmbedId || 'Y_Q1fq3f6FE';
  const youtubeChannelUrl =
    settings?.youtubeUrl || settings?.youtubeChannelUrl || 'https://m.youtube.com/@BeatGurus';
  const thumbnail =
    settings?.videoThumbnail ||
    '/images/gallery/f2f6f379-b6e.webp';

  return (
    <section
      id="stage-reel"
      aria-labelledby="live-reel-heading"
      className="bg-section relative w-full overflow-hidden bg-white text-black"
      style={{
        backgroundColor: '#ffffff',
        color: '#000000',
        padding: 'clamp(76px, 10vh, 136px) 0',
      }}
    >
      <div className="w-full px-4 sm:px-7 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clean YouTube Video Frame (8 cols) */}
          <figure className="lg:col-span-8 m-0 flex flex-col gap-3">
            <div className="relative aspect-video w-full overflow-hidden rounded-[22px] bg-[#111111]">
              {playing ? (
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                  title="Beat Gurus Live Percussion Performance — YouTube"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play Beat Gurus live performance video on YouTube"
                  className="group relative w-full h-full bg-transparent border-0 p-0 cursor-pointer block focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  data-cursor-hover
                >
                  <img
                    src={thumbnail}
                    alt="Beat Gurus live djembe and world percussion band performing on stage in Bangalore"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    style={{ filter: 'brightness(0.84)' }}
                  />

                  {/* Crisp recognizable YouTube play button */}
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-20 h-14 rounded-[14px] bg-[#000000]/85 text-white flex items-center justify-center transition-all duration-300 group-hover:bg-[#E5B800] group-hover:text-black group-hover:scale-105">
                      <Play size={26} fill="currentColor" style={{ marginLeft: '3px' }} />
                    </span>
                  </span>
                </button>
              )}
            </div>

            <figcaption className="flex flex-wrap items-center justify-between gap-2 font-viv-sans text-[13px] text-black/60">
              <span>Live on YouTube · Beat Gurus Unplugged Stage Performance</span>
              <a
                href={`https://www.youtube.com/watch?v=${videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="viv-link viv-link--thin text-black font-medium inline-flex items-center gap-1"
              >
                <span>Open on YouTube</span>
                <ArrowUpRight size={13} strokeWidth={1.6} />
              </a>
            </figcaption>
          </figure>

          {/* Right: Editorial SEO & Booking Funnel Column (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <h2
              id="live-reel-heading"
              className="font-viv-serif m-0 text-black"
              style={{
                fontSize: 'clamp(38px, 4.6vw, 68px)',
                lineHeight: 0.96,
                letterSpacing: '-0.025em',
                fontWeight: 400,
              }}
            >
              Live <span className="font-viv-it">on stage.</span>
            </h2>

            <p className="font-viv-sans text-[16px] leading-[1.62] text-black/75 m-0">
              Watch Bangalore&apos;s original djembe and world percussion band perform live with
              zero backing tracks. Ideal for corporate events, luxury weddings, sangeet nights,
              music festivals, and interactive drum circles across India and worldwide.
            </p>

            <ul className="m-0 p-0 list-none w-full border-t border-black/15 font-viv-sans text-[14px] text-black">
              <li className="py-3 border-b border-black/15 flex items-baseline justify-between gap-3">
                <span className="font-medium">Sound</span>
                <span className="text-black/60 text-right">Djembe, darbuka, didgeridoo &amp; flute</span>
              </li>
              <li className="py-3 border-b border-black/15 flex items-baseline justify-between gap-3">
                <span className="font-medium">Lineups</span>
                <span className="text-black/60 text-right">2 to 8 artists · Unplugged or mic&apos;d</span>
              </li>
              <li className="py-3 border-b border-black/15 flex items-baseline justify-between gap-3">
                <span className="font-medium">Booking</span>
                <span className="text-black/60 text-right">Replies within 24 hours</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-5 pt-1 font-viv-sans text-[14px] font-medium">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-[12px] bg-[#1A1A1A] text-white px-7 py-3.5 hover:bg-[#E5B800] hover:text-[#1A1A1A] transition-colors duration-300"
                data-cursor-hover
              >
                <span>Check Date Availability</span>
                <ArrowUpRight size={15} strokeWidth={1.8} />
              </a>
              <a
                href={youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="viv-link viv-link--thin text-black/70 hover:text-black"
              >
                YouTube Channel
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
