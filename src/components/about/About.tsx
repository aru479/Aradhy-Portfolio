import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Layers, Cpu, Trophy, CheckCircle2, Sparkles, MapPin, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO, AREAS_OF_INTEREST } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';

const ICON_MAP: Record<string, React.ReactNode> = {
  Brain: <Brain className="w-5 h-5" />,
  Code2: <Code2 className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Cpu: <Cpu className="w-5 h-5" />,
  Trophy: <Trophy className="w-5 h-5" />
};

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="About Me"
          title="Bridging AI/ML Research & Pragmatic Engineering"
          subtitle="Driven by the excitement of building scalable, intelligent systems from the ground up."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Narrative & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="bg-white dark:bg-stone-900 rounded-3xl p-8 border border-stone-200/90 dark:border-stone-800/90 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cobalt-500/5 rounded-bl-full pointer-events-none" />

              <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-4 flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-cobalt-50 dark:bg-cobalt-950/60 text-cobalt-600 dark:text-cobalt-400">
                  <Sparkles className="w-5 h-5" />
                </span>
                <span>The Builder's Mindset</span>
              </h3>

              <div className="space-y-4 text-stone-600 dark:text-stone-300 leading-relaxed text-base">
                {PERSONAL_INFO.bioParagraphs.map((para, i) => (
                  <p key={i}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Fast Bio Highlights */}
              <div className="mt-8 pt-6 border-t border-stone-100 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-cobalt-600 dark:text-cobalt-400">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-stone-400 font-mono block">Program</span>
                    <span className="text-xs font-bold text-stone-800 dark:text-stone-200">B.Tech CSE (AI/ML)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-cobalt-600 dark:text-cobalt-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-stone-400 font-mono block">Location</span>
                    <span className="text-xs font-bold text-stone-800 dark:text-stone-200">India</span>
                  </div>
                </div>
              </div>

              {/* Core Philosophy Callout */}
              <div className="mt-6 p-4 rounded-2xl bg-warm-100/70 dark:bg-stone-800/50 border border-stone-200/60 dark:border-stone-700/60">
                <p className="text-xs font-medium text-stone-700 dark:text-stone-300 italic">
                  "I believe great engineering isn't just about training the largest model or writing the most complex code—it's about deploying robust solutions that reliably solve tangible human problems."
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Areas of Interest Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-stone-900 dark:text-white">
                Core Areas of Interest
              </h3>
              <span className="text-xs font-mono text-cobalt-600 dark:text-cobalt-400 font-semibold">
                Specialized Domains
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {AREAS_OF_INTEREST.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="group p-4 sm:p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800/90 hover:border-cobalt-300 dark:hover:border-cobalt-700 hover:shadow-subtle-lift transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-cobalt-50 dark:bg-cobalt-950/60 text-cobalt-600 dark:text-cobalt-400 group-hover:bg-cobalt-600 group-hover:text-white transition-colors duration-300 shrink-0">
                      {ICON_MAP[item.icon] || <CheckCircle2 className="w-5 h-5" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="text-sm font-bold text-stone-900 dark:text-white group-hover:text-cobalt-600 dark:group-hover:text-cobalt-400 transition-colors">
                          {item.title}
                        </h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200/50 dark:border-stone-700/50 shrink-0">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;
