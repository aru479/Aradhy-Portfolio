import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, MapPin, Award, CheckCircle2, Cpu } from 'lucide-react';
import { EDUCATION_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';

export function Education() {
  return (
    <section id="education" className="py-20 md:py-28 bg-stone-50/60 dark:bg-[#0E131F]/40 border-y border-stone-200/60 dark:border-stone-800/60 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Academic Background"
          title="Formal Engineering & AI Foundation"
          subtitle="Rigorous academic training in computer science theory combined with cutting-edge artificial intelligence and machine learning specializations."
        />

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-200/90 dark:border-stone-800/90 shadow-sm relative overflow-hidden"
          >
            {/* Top decorative gradient accent */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cobalt-600 via-violetAccent-500 to-cobalt-400" />

            {/* Header / Degree Info */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-stone-100 dark:border-stone-800">
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-cobalt-50 dark:bg-cobalt-950/80 text-cobalt-600 dark:text-cobalt-400 border border-cobalt-100 dark:border-cobalt-900 shrink-0">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-cobalt-50 dark:bg-cobalt-950/60 text-cobalt-700 dark:text-cobalt-300 border border-cobalt-200/50 dark:border-cobalt-800/50 mb-1.5">
                    {EDUCATION_DATA.status}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white">
                    {EDUCATION_DATA.degree}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-cobalt-600 dark:text-cobalt-400 mt-0.5">
                    {EDUCATION_DATA.field}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1">
                    {EDUCATION_DATA.institution}
                  </p>
                </div>
              </div>

              <div className="flex md:flex-col items-start md:items-end justify-between text-xs font-mono text-stone-500 dark:text-stone-400 gap-2 shrink-0">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-400" />
                  <span>{EDUCATION_DATA.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-400" />
                  <span>{EDUCATION_DATA.location}</span>
                </div>
              </div>
            </div>

            {/* Core Coursework & Specialization Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
              
              {/* Focus Areas */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 font-mono mb-4 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cobalt-600 dark:text-cobalt-400" />
                  <span>Specialization Focus Pillars</span>
                </h4>
                <ul className="space-y-2.5">
                  {EDUCATION_DATA.focusAreas.map((area, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt-600 dark:bg-cobalt-400 mt-2 shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Coursework Modules */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 font-mono mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-cobalt-600 dark:text-cobalt-400" />
                  <span>Key Technical Coursework</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION_DATA.coursework.map((course, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-200/60 dark:border-stone-700/60"
                    >
                      {course}
                    </span>
                  ))}
                </div>

                {/* Academic Highlights */}
                <div className="mt-6 p-4 rounded-2xl bg-warm-100/60 dark:bg-stone-800/40 border border-stone-200/60 dark:border-stone-800">
                  <div className="flex items-center gap-2 text-xs font-bold font-mono text-cobalt-700 dark:text-cobalt-300 mb-2">
                    <Award className="w-4 h-4" />
                    <span>Academic Highlights</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-stone-600 dark:text-stone-400">
                    {EDUCATION_DATA.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}

export default Education;
