import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, Calendar, Flag, Award, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { HACKATHONS_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';

export function Hackathons() {
  return (
    <section id="hackathons" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Hackathons & Sprints"
          title="Building Under Pressure & Rapid Innovation"
          subtitle="Turning abstract concepts into validated, working prototypes within 24 to 36-hour sprint windows."
        />

        {/* Hackathon Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {HACKATHONS_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-7 border border-stone-200/90 dark:border-stone-800/90 shadow-sm hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Achievement Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/60">
                    <Trophy className="w-3.5 h-3.5 text-amber-500" />
                    <span>{item.achievement}</span>
                  </span>

                  <span className="text-xs font-mono text-stone-400">
                    {item.date}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-stone-900 dark:text-white">
                  {item.name}
                </h3>
                <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 mt-0.5">
                  Organized by {item.organizer}
                </p>

                {/* Role Pill */}
                <div className="mt-3 inline-block px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-cobalt-50 dark:bg-cobalt-950/60 text-cobalt-700 dark:text-cobalt-300 border border-cobalt-100 dark:border-cobalt-900">
                  Role: {item.role}
                </div>

                {/* Built Project Highlight */}
                <div className="mt-4 p-3.5 rounded-2xl bg-warm-50 dark:bg-stone-800/50 border border-stone-200/60 dark:border-stone-800">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold block mb-1">
                    Prototype Built
                  </span>
                  <span className="text-sm font-bold text-stone-800 dark:text-stone-200">
                    {item.projectBuilt}
                  </span>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {item.summary}
                </p>

                {/* Tech Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.techStack.map(tech => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200/50 dark:border-stone-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Learnings List */}
              <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800/80">
                <span className="text-[11px] font-mono font-bold text-stone-400 uppercase tracking-wider block mb-2">
                  Sprint Takeaways
                </span>
                <ul className="space-y-1.5 text-xs text-stone-600 dark:text-stone-400">
                  {item.learnings.map((learn, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-400 shrink-0 mt-0.5" />
                      <span>{learn}</span>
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
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-cobalt-900 via-stone-900 to-violetAccent-950 text-white shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-cobalt-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider text-cobalt-300 uppercase">
                <Zap className="w-3.5 h-3.5" />
                <span>The Hackathon Philosophy</span>
              </span>
              <p className="text-base sm:text-lg font-medium text-stone-200 max-w-2xl leading-relaxed">
                "Hackathons teach you to cut through fluff, prioritize minimum viable functionality, write modular code under pressure, and deliver working value."
              </p>
            </div>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-white text-stone-900 hover:bg-stone-100 transition-colors shrink-0 shadow-sm"
            >
              <span>See Hackathon Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hackathons;
