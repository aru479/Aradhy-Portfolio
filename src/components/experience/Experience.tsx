import React from 'react';
import { motion } from 'framer-motion';
import { Users, Code, Compass, GitBranch, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_ACTIVITIES } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  'Technical Community': <Users className="w-4 h-4" />,
  'Leadership': <Compass className="w-4 h-4" />,
  'Open Source': <GitBranch className="w-4 h-4" />
};

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-stone-50/60 dark:bg-[#0E131F]/40 border-y border-stone-200/60 dark:border-stone-800/60 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Involvement & Leadership"
          title="Experience & Technical Activities"
          subtitle="Collaborative leadership, technical communities, peer mentoring, and self-directed systems engineering."
        />

        <div className="max-w-4xl mx-auto space-y-6">
          {EXPERIENCE_ACTIVITIES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-8 border border-stone-200/90 dark:border-stone-800/90 shadow-sm hover:shadow-subtle-lift transition-all duration-300"
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-cobalt-50 dark:bg-cobalt-950/60 text-cobalt-700 dark:text-cobalt-300 border border-cobalt-200/50 dark:border-cobalt-800/50">
                      {TYPE_ICONS[item.type] || <Code className="w-3.5 h-3.5" />}
                      <span>{item.type}</span>
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-stone-900 dark:text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm font-semibold text-cobalt-600 dark:text-cobalt-400 mt-0.5">
                    {item.organization}
                  </p>
                </div>

                <div className="flex sm:flex-col items-start sm:items-end justify-between text-xs font-mono text-stone-500 dark:text-stone-400 gap-1 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-400" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-400" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>

              {/* Description Bullet Points */}
              <div className="mt-5 space-y-2.5">
                {item.description.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-cobalt-600 dark:text-cobalt-400 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              {/* Technologies Tagged */}
              {item.technologies && (
                <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800/80 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider">
                    Core Focus:
                  </span>
                  {item.technologies.map(tech => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200/50 dark:border-stone-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;
