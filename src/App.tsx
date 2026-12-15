import React, { useEffect, useRef } from 'react';
import { Navbar } from './components/common/Navbar';
import { Hero } from './components/hero/Hero';
import { About } from './components/about/About';
import { Skills } from './components/skills/Skills';
import { Projects } from './components/projects/Projects';
import { Education } from './components/education/Education';
import { Hackathons } from './components/hackathons/Hackathons';
import { Contact } from './components/contact/Contact';
import { Footer } from './components/common/Footer';
import { CustomCursor } from './components/common/CustomCursor';

function JourneyRail() {
  const fillRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const update = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? window.scrollY / range : 0;
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <div className="journey-rail" aria-hidden="true"><span ref={fillRef} /></div>;
}

export function App() {
  return (
    <div className="relative min-h-screen bg-warm-50 dark:bg-[#0B0F19] text-stone-900 dark:text-stone-100 font-sans selection:bg-cobalt-500 selection:text-white transition-colors duration-300">
      {/* Subtle Custom Cursor for Desktop */}
      <CustomCursor />
      <JourneyRail />

      {/* 1. Navbar */}
      <Navbar />

      <main id="main-content">
        {/* 2. Hero Section with 3D Canvas */}
        <Hero />

        {/* 3. About Me Section */}
        <About />

        {/* 4. Technical Skills Section */}
        <Skills />

        {/* 5. Featured Projects Section (MicroGrid Command, ROAMNET & Case Studies) */}
        <Projects />

        {/* 6. Education Section */}
        <Education />

        {/* 7. Hackathons & Achievements Section */}
        <Hackathons />

        {/* 10. Contact Section */}
        <Contact />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}

export default App;
