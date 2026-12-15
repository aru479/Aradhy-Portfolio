import React from 'react';
import { motion } from 'framer-motion';
import { Zap, MapPin, Users, CheckCircle2, ArrowRight, BookOpen, Layers } from 'lucide-react';
import { HACKATHONS_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';

export function Hackathons() {
  return (
    <section id="hackathons" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Hackathons & Rapid Innovation"
          title="Building Under Pressure & Sprint Execution"
          subtitle="Turning problem statements into validated, functional engineering prototypes within intensive 24 to 36-hour sprint constraints."
        />

        {/* Balanced Two-Column Hackathon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {HACKATHONS_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-8 border border-stone-200/90 dark:border-stone-800/90 shadow-sm hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Event Header & Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cobalt-50 dark:bg-cobalt-950/70 text-cobalt-700 dark:text-cobalt-300 border border-cobalt-200/60 dark:border-cobalt-800/60">
                      Hackathon Prototype
                    </span>
                    {item.team && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-violetAccent-50 dark:bg-violetAccent-950/70 text-violetAccent-700 dark:text-violetAccent-300 border border-violetAccent-200/60 dark:border-violetAccent-800/60">
                        <Users className="w-3 h-3" />
                        <span>Team: {item.team}</span>
                      </span>
                    )}
                  </div>

                  {item.location && (
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-stone-500 dark:text-stone-400">
                      <MapPin className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-400" />
                      <span>{item.location}</span>
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight">
                  {item.name}
                </h3>

                {/* Built Project Highlight Card */}
                <div className="mt-4 p-4 rounded-2xl bg-warm-50 dark:bg-stone-800/50 border border-stone-200/70 dark:border-stone-800">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold flex items-center gap-1">
                      <Layers className="w-3 h-3 text-cobalt-600 dark:text-cobalt-400" />
                      Project Engineered
                    </span>
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-cobalt-600 dark:text-cobalt-400 hover:text-cobalt-700 transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                  <h4 className="text-base font-bold text-stone-900 dark:text-white">
                    {item.projectBuilt}
                  </h4>
                  <p className="text-xs text-cobalt-700 dark:text-cobalt-300 font-medium mt-0.5">
                    {item.description}
                  </p>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {item.summary}
                </p>

                {/* Tech Chips */}
                <div className="mt-5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 font-semibold block mb-2">
                    Verified Sprint Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.techStack.map(tech => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200/60 dark:border-stone-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sprint Takeaways & Engineering Learnings */}
              <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800">
                <span className="text-[11px] font-mono font-bold text-stone-400 uppercase tracking-wider block mb-2.5">
                  Sprint Engineering Takeaways
                </span>
                <ul className="space-y-2 text-xs text-stone-600 dark:text-stone-400">
                  {item.learnings.map((learn, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{learn}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hackathon Mindset Quote Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-12 max-w-5xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-stone-900 via-cobalt-950 to-stone-900 text-white shadow-lg relative overflow-hidden border border-stone-800"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider text-cobalt-300 uppercase">
                <Zap className="w-3.5 h-3.5" />
                <span>The Hackathon Philosophy</span>
              </span>
              <p className="text-sm sm:text-base font-medium text-stone-200 max-w-2xl leading-relaxed">
                "Hackathons teach you to cut through fluff, prioritize minimum viable functionality, write modular code under pressure, and deliver working value."
              </p>
            </div>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-white text-stone-900 hover:bg-stone-100 transition-colors shrink-0 shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5 text-cobalt-600" />
              <span>Explore Project Case Studies</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hackathons;