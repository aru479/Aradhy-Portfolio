import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 border-y border-stone-200/70 bg-stone-50/60 py-20 dark:border-stone-800/70 dark:bg-[#0E131F]/40 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Education"
          title="Learning the foundations"
          subtitle="My current academic path in computer science and artificial intelligence."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-cobalt-500 via-cobalt-300/70 to-transparent sm:left-[27px]" aria-hidden="true" />
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative pl-12 sm:pl-16"
          >
            <span className="absolute left-[11px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-4 border-white bg-cobalt-600 shadow-[0_0_0_5px_rgba(37,99,235,.12)] dark:border-[#0B0F19] sm:left-[19px]" aria-hidden="true" />
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/5 dark:border-stone-800 dark:bg-stone-900 sm:p-9">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border border-cobalt-100 bg-cobalt-50 p-3.5 text-cobalt-700 dark:border-cobalt-900 dark:bg-cobalt-950/60 dark:text-cobalt-300"><GraduationCap className="h-7 w-7" /></span>
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-cobalt-700 dark:text-cobalt-300">{EDUCATION_DATA.status}</span>
                    <h3 className="mt-2 text-xl font-extrabold tracking-tight text-stone-950 dark:text-white sm:text-2xl">{EDUCATION_DATA.degree}</h3>
                    <p className="mt-1 font-semibold text-cobalt-700 dark:text-cobalt-300">{EDUCATION_DATA.field}</p>
                    <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{EDUCATION_DATA.institution}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 text-xs font-mono text-stone-500 dark:text-stone-400 sm:flex-col sm:items-end">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-cobalt-600" />{EDUCATION_DATA.duration}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-cobalt-600" />{EDUCATION_DATA.location}</span>
                </div>
              </div>

              <div className="mt-7 border-t border-stone-100 pt-6 dark:border-stone-800">
                <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[.18em] text-stone-400">Areas I’m exploring</p>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION_DATA.focusAreas.map((area) => (
                    <span key={area} className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 dark:border-stone-700 dark:bg-stone-800/70 dark:text-stone-300">{area}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

export default Education;
