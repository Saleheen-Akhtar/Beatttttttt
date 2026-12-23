import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Instruments from '../components/Instruments';
import Services from '../components/Services';
import InstrumentShowcase from '../components/InstrumentShowcase';
import Showcase from '../components/Showcase';
import VideoSection from '../components/VideoSection';
import Achievements from '../components/Achievements';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';

const HomePage = ({ navigate }) => {
  return (
    <main id="main-content" className="home-screen w-full max-w-full overflow-x-clip bg-white">
      <Hero navigate={navigate} />
      <About />
      <Instruments navigate={navigate} />
      <Services />
      <InstrumentShowcase />
      <Showcase navigate={navigate} />
      <VideoSection />
      <Achievements />
      <Testimonials />
      <FAQ />
      <Contact navigate={navigate} />
    </main>
  );
};

export default HomePage;
