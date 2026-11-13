import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Network, Radio, BookOpen, Compass, HeartHandshake } from 'lucide-react';
import { BEYOND_CODING } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';

const ICON_MAP: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-5 h-5" />,
  Network: <Network className="w-5 h-5" />,
  Radio: <Radio className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />
};

export function BeyondCoding() {
  return (
    <section id="beyond" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Dimensions"
          title="Beyond the Terminal"
          subtitle="The habits, intellectual pursuits, and engineering curiosities that shape how I think and build."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BEYOND_CODING.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200/90 dark:border-stone-800/90 shadow-sm hover:border-cobalt-300 dark:hover:border-cobalt-700 hover:shadow-subtle-lift transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-cobalt-50 dark:bg-cobalt-950/60 text-cobalt-600 dark:text-cobalt-400">
                    {ICON_MAP[item.iconName] || <Compass className="w-5 h-5" />}
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 border border-stone-200/50 dark:border-stone-700/50">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-base font-bold text-stone-900 dark:text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800/80 flex items-center gap-1.5 text-[11px] font-mono text-cobalt-600 dark:text-cobalt-400">
                <span>Continuous Growth</span>
                <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default BeyondCoding;
