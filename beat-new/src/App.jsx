import React, { useEffect, useState, useCallback } from 'react';
import Lenis from 'lenis';
import { SitePreloader, RouteWipe } from './components/PreloaderAndWipe';
import { GlobalChrome } from './components/GlobalChrome';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShowsLineupPage, ShowWorldDetailPage } from './pages/ShowsPage';
import { AboutPage } from './pages/AboutPage';
import { PressPage } from './pages/PressPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [route, setRoute] = useState(() => window.location.pathname || '/');
  const [ready, setReady] = useState(false);
  const [wiping, setWiping] = useState(false);

  // Smooth scrolling via Lenis (matching sweet-tape.com)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Browser back / forward
  useEffect(() => {
    const onPop = () => {
      setRoute(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Full-screen layered rainbow wipe transition between routes
  const navigate = useCallback(
    (path) => {
      if (path === route) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setWiping(true);
      window.setTimeout(() => {
        window.history.pushState({}, '', path);
        setRoute(path);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 360);
      window.setTimeout(() => {
        setWiping(false);
      }, 1020);
    },
    [route]
  );

  const renderPage = () => {
    if (route === '/shows') return <ShowsLineupPage navigate={navigate} />;
    if (route.startsWith('/shows/')) {
      const slug = route.replace('/shows/', '').replace(/\/$/, '');
      return <ShowWorldDetailPage slug={slug} navigate={navigate} />;
    }
    if (route === '/about') return <AboutPage navigate={navigate} />;
    if (route === '/press') return <PressPage />;
    if (route === '/contact') return <ContactPage />;
    return <HomePage navigate={navigate} />;
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#14110E]">
      <SitePreloader onDone={() => setReady(true)} />
      <RouteWipe isWiping={wiping} />
      <GlobalChrome route={route} navigate={navigate} ready={ready} />

      {renderPage()}

      <Footer navigate={navigate} />
    </div>
  );
}
