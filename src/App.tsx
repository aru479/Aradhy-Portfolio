import React from 'react';
import { Navbar } from './components/common/Navbar';
import { Hero } from './components/hero/Hero';
import { About } from './components/about/About';
import { Skills } from './components/skills/Skills';
import { Projects } from './components/projects/Projects';
import { Education } from './components/education/Education';
import { Hackathons } from './components/hackathons/Hackathons';
import { Experience } from './components/experience/Experience';
import { BeyondCoding } from './components/beyond/BeyondCoding';
import { Contact } from './components/contact/Contact';
import { Footer } from './components/common/Footer';
import { CustomCursor } from './components/common/CustomCursor';

export function App() {
  return (
    <div className="relative min-h-screen bg-warm-50 dark:bg-[#0B0F19] text-stone-900 dark:text-stone-100 font-sans selection:bg-cobalt-500 selection:text-white transition-colors duration-300">
      {/* Subtle Custom Cursor for Desktop */}
      <CustomCursor />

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

        {/* 8. Experience & Activities Section */}
        <Experience />

        {/* 9. Beyond Coding Section */}
        <BeyondCoding />

        {/* 10. Contact Section */}
        <Contact />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}

export default App;
