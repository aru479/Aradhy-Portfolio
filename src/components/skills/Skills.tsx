import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Code, Laptop, Terminal, Sparkles, Check, CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';

const ICON_MAP: Record<string, React.ReactNode> = {
  BrainCircuit: <BrainCircuit className="w-5 h-5" />,
  Code: <Code className="w-5 h-5" />,
  Laptop: <Laptop className="w-5 h-5" />,
  Terminal: <Terminal className="w-5 h-5" />
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredCategories = selectedCategory === 'all'
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter(c => c.id === selectedCategory);

  return (
    <section id="skills" className="py-20 md:py-28 bg-stone-50/60 dark:bg-[#0E131F]/40 border-y border-stone-200/60 dark:border-stone-800/60 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Technical Skills"
          title="Engineered for Scalability & Machine Intelligence"
          subtitle="A comprehensive toolkit spanning predictive modeling, systems programming, and modern full-stack development."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              selectedCategory === 'all'
                ? 'bg-cobalt-600 text-white shadow-sm'
                : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white border border-stone-200 dark:border-stone-800'
            }`}
          >
            All Skills ({SKILL_CATEGORIES.reduce((acc, cat) => acc + cat.skills.length, 0)})
          </button>

          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-cobalt-600 text-white shadow-sm'
                  : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white border border-stone-200 dark:border-stone-800'
              }`}
            >
              {ICON_MAP[cat.iconName]}
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category, catIdx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: catIdx * 0.05 }}
                className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-7 border border-stone-200/90 dark:border-stone-800/90 shadow-sm hover:shadow-subtle-lift transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-cobalt-50 dark:bg-cobalt-950/60 text-cobalt-600 dark:text-cobalt-400">
                      {ICON_MAP[category.iconName]}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-stone-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills List with Proficiency Meters */}
                  <div className="mt-5 space-y-3.5">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="group">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <div className="flex items-center gap-1.5 font-medium text-stone-800 dark:text-stone-200">
                            <span>{skill.name}</span>
                            {skill.featured && (
                              <span className="w-1.5 h-1.5 rounded-full bg-cobalt-600 dark:bg-cobalt-400" title="Core competency" />
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {skill.badge && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 border border-stone-200/60 dark:border-stone-700/60">
                                {skill.badge}
                              </span>
                            )}
                            <span className="font-mono text-[11px] text-stone-400">
                              {skill.level}%
                            </span>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-1.5 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-cobalt-600 to-violetAccent-600 rounded-full group-hover:from-cobalt-500 group-hover:to-violetAccent-500 transition-colors"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Micro Category Footnote */}
                <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-[11px] text-stone-400 font-mono">
                  <span>Applied across projects & hackathons</span>
                  <span className="text-cobalt-600 dark:text-cobalt-400 font-bold">Practical Focus</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

export default Skills;
