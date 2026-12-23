import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { showTypes as staticShows } from '../data/showData';
import { getShows } from '../sanity/api';

const PRIMARY_NAV = [
  { id: 'about', label: 'Story', href: '#about' },
  { id: 'instruments', label: 'Live Sets', href: '#instruments' },
  { id: 'services', label: 'Offerings', href: '#services' },
  { id: 'stage-reel', label: 'Live Reel', href: '#stage-reel' },
  { id: 'milestones', label: 'Press', href: '#milestones' },
];

const ALL_SECTIONS = [
  { id: 'about', label: 'Story', href: '#about', meta: '01' },
  { id: 'instruments', label: 'Live Sets', href: '#instruments', meta: '02' },
  { id: 'services', label: 'Offerings', href: '#services', meta: '03' },
  { id: 'stage-reel', label: 'Live Reel', href: '#stage-reel', meta: '04' },
  { id: 'milestones', label: 'Press', href: '#milestones', meta: '05' },
  { id: 'testimonials', label: 'Voices', href: '#testimonials', meta: '06' },
  { id: 'faq', label: 'Info', href: '#faq', meta: '07' },
  { id: 'contact', label: 'Book', href: '#contact', meta: '08' },
];

const EXPO_OUT = [0.22, 1, 0.36, 1];

const Navbar = ({ isHomeRoute, navigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [leftHovered, setLeftHovered] = useState(false);
  // Which dropdown is open: null | 'menu' | 'shows'
  const [openMenu, setOpenMenu] = useState(null);
  const [activeSection, setActiveSection] = useState('');
  const [shows, setShows] = useState(staticShows);
  const [currentPath, setCurrentPath] = useState(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const prevScrolledRef = useRef(false);
  const headerRef = useRef(null);

  // Sync live show formats from Sanity with instant static fallback
  useEffect(() => {
    let isMounted = true;
    getShows().then((data) => {
      if (isMounted && Array.isArray(data) && data.length > 0) {
        setShows(data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Track pathname changes for active show highlight on /shows/:slug
  useEffect(() => {
    const syncPath = () => setCurrentPath(window.location.pathname);
    syncPath();
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, [isHomeRoute]);

  // Scroll collapse past 40px + auto-close dropdown when crossing threshold
  useEffect(() => {
    const syncScroll = () => {
      const isPast = window.scrollY > 40;
      setScrolled(isPast);
      if (isPast && !prevScrolledRef.current) {
        setOpenMenu(null);
      }
      prevScrolledRef.current = isPast;
    };

    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    return () => window.removeEventListener('scroll', syncScroll);
  }, []);

  // Highlight active homepage section in nav and dropdown
  useEffect(() => {
    if (!isHomeRoute) {
      setActiveSection('');
      return;
    }

    const targets = ALL_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomeRoute]);

  // Escape & click-outside handlers
  useEffect(() => {
    if (!openMenu) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };

    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [openMenu]);

  const activeShow = shows.find((s) => currentPath === `/shows/${s.slug}`);
  const isShowPage = currentPath.startsWith('/shows/');

  const scrollToHash = (hash) => {
    const id = hash.replace(/^#/, '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleBrandClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setOpenMenu(null);
    if (navigate) {
      navigate('/');
    } else {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
    setCurrentPath('/');
    window.scrollTo({ top: 0, left: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleSectionClick = (e, hash) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setOpenMenu(null);

    if (isHomeRoute) {
      if (window.location.hash !== hash) {
        window.history.pushState({}, '', hash);
      }
      scrollToHash(hash);
      return;
    }

    if (isShowPage && hash === '#contact') {
      const bookEl = document.getElementById('book-cta');
      if (bookEl) {
        bookEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
        return;
      }
    }

    window.history.pushState({}, '', `/${hash}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
    setCurrentPath('/');
    window.setTimeout(() => scrollToHash(hash), 120);
  };

  const handleShowClick = (e, slug) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setOpenMenu(null);
    const path = `/shows/${slug}`;
    if (navigate) {
      navigate(path);
    } else {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
    setCurrentPath(path);
  };

  const scopedHref = (hash) => {
    if (isShowPage && hash === '#contact') return '#book-cta';
    return isHomeRoute ? hash : `/${hash}`;
  };

  const islandInitial = prefersReducedMotion ? false : { opacity: 0, y: -18 };
  const islandAnimate = { opacity: 1, y: 0 };

  const menuOpen = openMenu === 'menu';
  const showsOpen = openMenu === 'shows';
  // Left bar extends whenever at top OR hovered/focused OR menu open
  const linksVisible = !scrolled || leftHovered || menuOpen;

  return (
    <header
      ref={headerRef}
      className={`split-nav${scrolled ? ' is-scrolled' : ''}${leftHovered || menuOpen ? ' is-expanded' : ''}`}
    >
      <div className="split-nav__inner">
        {/* Left Island: Brand Wordmark + Auto-Extending 5 Nav Links + Two-Dot Trigger */}
        <motion.div
          className="split-nav__anchor"
          initial={islandInitial}
          animate={islandAnimate}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.85, delay: 0.28, ease: EXPO_OUT }
          }
          onMouseEnter={() => setLeftHovered(true)}
          onMouseLeave={() => setLeftHovered(false)}
          onFocus={() => setLeftHovered(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setLeftHovered(false);
            }
          }}
        >
          <div className="split-nav__pill split-nav__left">
            <a
              href="/"
              className="split-nav__brand"
              onClick={handleBrandClick}
              aria-label="Beat Gurus Home"
            >
              <span className="split-nav__wordmark">BEAT GURUS</span>
              <span className="split-nav__dot" aria-hidden="true" />
            </a>

            <nav
              className="split-nav__links"
              aria-label="Primary navigation"
              aria-hidden={!linksVisible}
            >
              {PRIMARY_NAV.map((item) => {
                const isActive = isHomeRoute && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={scopedHref(item.href)}
                    className={`split-nav__link${isActive ? ' is-active' : ''}`}
                    tabIndex={linksVisible ? 0 : -1}
                    onClick={(e) => handleSectionClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              className={`split-nav__trigger${menuOpen ? ' is-open' : ''}`}
              aria-label="Open site navigation menu"
              aria-expanded={menuOpen}
              aria-controls="split-nav-menu-dd"
              onClick={() => setOpenMenu((prev) => (prev === 'menu' ? null : 'menu'))}
            >
              <svg width="4" height="16" viewBox="0 0 4 16" fill="none" aria-hidden="true">
                <circle cx="2" cy="2" r="2" fill="currentColor" />
                <circle cx="2" cy="14" r="2" fill="currentColor" />
              </svg>
            </button>
          </div>

          {/* Left Dropdown: All Homepage Sections + Quick Show Links */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="split-nav-menu-dd"
                className="split-nav__dropdown split-nav__dropdown--left"
                role="menu"
                aria-label="Explore Beat Gurus"
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EXPO_OUT }}
              >
                <div className="split-nav__dd-label">Explore</div>
                <div className="split-nav__dd-group">
                  {ALL_SECTIONS.map((item) => {
                    const isActive = isHomeRoute && activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={scopedHref(item.href)}
                        role="menuitem"
                        className={`split-nav__dd-row${isActive ? ' is-active' : ''}`}
                        onClick={(e) => handleSectionClick(e, item.href)}
                      >
                        <span>{item.label}</span>
                        <span className="split-nav__dd-meta">{item.meta}</span>
                      </a>
                    );
                  })}
                </div>

                <div className="split-nav__dd-divider" aria-hidden="true" />

                <div className="split-nav__dd-label">Live Show Formats</div>
                <div className="split-nav__dd-group">
                  {shows.map((show, idx) => {
                    const isActive = currentPath === `/shows/${show.slug}`;
                    return (
                      <a
                        key={show.slug}
                        href={`/shows/${show.slug}`}
                        role="menuitem"
                        className={`split-nav__dd-row${isActive ? ' is-active' : ''}`}
                        onClick={(e) => handleShowClick(e, show.slug)}
                      >
                        <span>{show.title}</span>
                        <span className="split-nav__dd-meta">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right Island: Live Shows Dropdown Trigger + Sharp Book Now CTA */}
        <motion.div
          className="split-nav__anchor"
          initial={islandInitial}
          animate={islandAnimate}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.85, delay: 0.36, ease: EXPO_OUT }
          }
        >
          <div className="split-nav__pill split-nav__right">
            <button
              type="button"
              className={`split-nav__shows-btn${showsOpen ? ' is-open' : ''}`}
              aria-expanded={showsOpen}
              aria-controls="split-nav-shows-dd"
              onClick={() => setOpenMenu((prev) => (prev === 'shows' ? null : 'shows'))}
            >
              <span className="split-nav__shows-label-mobile">Shows</span>
              <span className="split-nav__shows-label-desktop">
                {activeShow ? activeShow.title : 'Shows'}
              </span>
            </button>

            <a
              href={scopedHref('#contact')}
              className="split-nav__cta"
              onClick={(e) => handleSectionClick(e, '#contact')}
            >
              Book Now
            </a>
          </div>

          {/* Right Dropdown: Beat Gurus Show Format Pages */}
          <AnimatePresence>
            {showsOpen && (
              <motion.div
                id="split-nav-shows-dd"
                className="split-nav__dropdown split-nav__dropdown--right"
                role="menu"
                aria-label="Beat Gurus Show Formats"
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EXPO_OUT }}
              >
                <div className="split-nav__dd-label">Show Formats</div>
                <div className="split-nav__dd-group">
                  {shows.map((show, idx) => {
                    const isActive = currentPath === `/shows/${show.slug}`;
                    return (
                      <a
                        key={show.slug}
                        href={`/shows/${show.slug}`}
                        role="menuitem"
                        className={`split-nav__dd-row${isActive ? ' is-active' : ''}`}
                        onClick={(e) => handleShowClick(e, show.slug)}
                      >
                        <span>{show.title}</span>
                        <span className="split-nav__dd-meta">
                          {show.duration ? show.duration.split(' ')[0] : String(idx + 1).padStart(2, '0')}
                        </span>
                      </a>
                    );
                  })}
                </div>
                <div className="split-nav__dd-divider" aria-hidden="true" />
                <a
                  href={scopedHref('#instruments')}
                  role="menuitem"
                  className="split-nav__dd-row"
                  onClick={(e) => handleSectionClick(e, '#instruments')}
                >
                  <span>All Formats</span>
                  <span className="split-nav__dd-meta">View →</span>
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </header>
  );
};

export default Navbar;
