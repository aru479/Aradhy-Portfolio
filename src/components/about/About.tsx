import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Terminal, 
  Cpu, 
  MapPin, 
  GraduationCap, 
  Compass, 
  Quote, 
  ArrowUpRight,
  Code2,
  Workflow
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';

export function About() {
  const bio = PERSONAL_INFO.bioParagraphs;

  return (
    <section 
      id="about" 
      className="py-24 md:py-32 relative scroll-mt-20 overflow-hidden"
    >
      {/* Background Decorative Grid Accents */}
      <div className="absolute top-12 right-12 w-96 h-96 bg-cobalt-500/5 dark:bg-cobalt-400/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-12 left-12 w-80 h-80 bg-violetAccent-500/5 dark:bg-violetAccent-400/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Heading */}
        <div className="mb-14 md:mb-20">
          <SectionHeading
            badge="Editorial // Profile"
            title="Building With Purpose, Learning By Doing"
            subtitle="An undergraduate engineer specializing in Artificial Intelligence and Machine Learning, driven to build pragmatic software solutions."
            align="center"
          />
        </div>

        {/* Asymmetric Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Editorial Narrative (7 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col space-y-6"
          >
            {/* Editorial Lead Card */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800/90 shadow-xs relative overflow-hidden backdrop-blur-sm">
              
              {/* Technical Blueprint Accent Corner */}
              <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-stone-400 dark:text-stone-500 uppercase tracking-widest pointer-events-none select-none">
                [SYS: DEV_PROFILE]
              </div>

              {/* Lead Paragraph */}
              <div className="relative mb-6">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cobalt-600 dark:text-cobalt-400 mb-2 block">
                  Foundational Purpose
                </span>
                <p className="text-lg sm:text-xl font-medium text-stone-900 dark:text-white leading-relaxed">
                  {bio[0]}
                </p>
              </div>

              {/* Body Paragraphs */}
              <div className="space-y-4 text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
                <p>
                  {bio[1]}
                </p>
                <p>
                  {bio[2]}
                </p>
              </div>

              {/* Editorial Pull-Quote Block */}
              <div className="my-8 relative p-6 sm:p-7 rounded-2xl bg-warm-100/70 dark:bg-stone-800/60 border-l-4 border-cobalt-600 dark:border-cobalt-500 border-stone-200/60 dark:border-stone-700/60">
                <div className="absolute -top-3 right-5 p-1.5 rounded-lg bg-cobalt-600 text-white shadow-xs">
                  <Quote className="w-3.5 h-3.5" />
                </div>
                <blockquote className="text-base sm:text-lg font-semibold text-stone-900 dark:text-white italic leading-snug">
                  "{bio[3]}"
                </blockquote>
                <span className="block mt-2 font-mono text-xs text-cobalt-600 dark:text-cobalt-400 font-semibold tracking-wide uppercase">
                  — Core Engineering Philosophy
                </span>
              </div>

              {/* Vision & Goal Paragraph */}
              <div className="pt-2 text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cobalt-600 dark:text-cobalt-400 mb-1.5 block">
                  Aspirational Horizon
                </span>
                <p className="font-medium text-stone-800 dark:text-stone-200">
                  {bio[4]}
                </p>
              </div>

              {/* Factual Academic Metadata Badges */}
              <div className="mt-8 pt-6 border-t border-stone-100 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-cobalt-50 dark:bg-cobalt-950/80 text-cobalt-600 dark:text-cobalt-400 shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">
                      Program
                    </span>
                    <span className="text-xs font-bold text-stone-900 dark:text-stone-100">
                      B.Tech CSE (AI/ML)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-cobalt-50 dark:bg-cobalt-950/80 text-cobalt-600 dark:text-cobalt-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">
                      Location
                    </span>
                    <span className="text-xs font-bold text-stone-900 dark:text-stone-100">
                      India
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-cobalt-50 dark:bg-cobalt-950/80 text-cobalt-600 dark:text-cobalt-400 shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">
                      Discipline
                    </span>
                    <span className="text-xs font-bold text-stone-900 dark:text-stone-100">
                      AI/ML & Software
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Engineering Blueprint & Principles (5 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Schematic Architectural Card */}
            <div className="p-7 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800/90 shadow-xs relative overflow-hidden backdrop-blur-sm">
              
              {/* Technical Header with Crosshairs */}
              <div className="flex items-center justify-between pb-5 border-b border-stone-100 dark:border-stone-800 mb-6">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-white">
                  <Workflow className="w-4 h-4 text-cobalt-600 dark:text-cobalt-400" />
                  <span>Engineering Principles</span>
                </div>
                <span className="font-mono text-[11px] text-cobalt-600 dark:text-cobalt-400 font-semibold px-2 py-0.5 rounded bg-cobalt-50 dark:bg-cobalt-950/60 border border-cobalt-200/60 dark:border-cobalt-800/60">
                  REF: Tenets
                </span>
              </div>

              {/* Mindset Pillars */}
              <div className="space-y-4">
                
                {/* Pillar 1 */}
                <div className="p-4 rounded-2xl bg-stone-50/80 dark:bg-stone-800/50 border border-stone-200/60 dark:border-stone-700/60 hover:border-cobalt-300 dark:hover:border-cobalt-700 transition-colors">
                  <div className="flex items-start gap-3.5">
                    <span className="font-mono text-xs font-black text-cobalt-600 dark:text-cobalt-400 shrink-0 mt-0.5">
                      01 //
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-stone-900 dark:text-white">
                        Real-World Problem Solving
                      </h4>
                      <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
                        Moving past purely academic exercises to design technology that directly addresses tangible operational bottlenecks.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pillar 2 */}
                <div className="p-4 rounded-2xl bg-stone-50/80 dark:bg-stone-800/50 border border-stone-200/60 dark:border-stone-700/60 hover:border-cobalt-300 dark:hover:border-cobalt-700 transition-colors">
                  <div className="flex items-start gap-3.5">
                    <span className="font-mono text-xs font-black text-cobalt-600 dark:text-cobalt-400 shrink-0 mt-0.5">
                      02 //
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-stone-900 dark:text-white">
                        Hackathon Collaboration & Velocity
                      </h4>
                      <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
                        Thriving under strict sprint clocks to convert ideas into functional prototypes through rapid experimentation and teamwork.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pillar 3 */}
                <div className="p-4 rounded-2xl bg-stone-50/80 dark:bg-stone-800/50 border border-stone-200/60 dark:border-stone-700/60 hover:border-cobalt-300 dark:hover:border-cobalt-700 transition-colors">
                  <div className="flex items-start gap-3.5">
                    <span className="font-mono text-xs font-black text-cobalt-600 dark:text-cobalt-400 shrink-0 mt-0.5">
                      03 //
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-stone-900 dark:text-white">
                        The "Learning By Doing" Loop
                      </h4>
                      <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
                        Constantly sharpening programming fundamentals and exploring new stacks through hands-on project creation and revision.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Engineering Blueprint Graphic */}
              <div className="mt-6 pt-5 border-t border-stone-100 dark:border-stone-800">
                <div className="p-4 rounded-2xl bg-warm-50 dark:bg-stone-950/60 border border-stone-200/60 dark:border-stone-800 font-mono text-xs">
                  <div className="flex items-center justify-between text-[11px] text-stone-400 mb-2">
                    <span className="flex items-center gap-1.5 text-cobalt-600 dark:text-cobalt-400">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>builder_loop.py</span>
                    </span>
                    <span>ACTIVE</span>
                  </div>
                  <pre className="text-[11px] text-stone-700 dark:text-stone-300 leading-snug overflow-x-auto">
                    <code>
{`while passionate:
    concept = explore_emerging_tech()
    solution = build_practical(concept)
    knowledge += learn_by_doing(solution)`}
                    </code>
                  </pre>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;
