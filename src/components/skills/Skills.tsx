import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Layers, 
  Database, 
  Wrench, 
  Sparkles, 
  Check, 
  Terminal, 
  Cpu,
  ShieldCheck,
  Filter
} from 'lucide-react';
import { 
  PythonIcon, 
  HtmlIcon, 
  CssIcon, 
  MysqlIcon, 
  GitIcon, 
  GithubIcon, 
  VscodeIcon, 
  AntigravityIcon 
} from '../common/Icons';
import { VERIFIED_SKILLS, SKILL_CATEGORIES } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';
import { SkillItem } from '../../types';

const TECH_ICONS: Record<string, React.ReactNode> = {
  Python: <PythonIcon className="w-6 h-6 text-cobalt-600 dark:text-cobalt-400" />,
  HTML: <HtmlIcon className="w-6 h-6 text-amber-600 dark:text-amber-500" />,
  CSS: <CssIcon className="w-6 h-6 text-sky-600 dark:text-sky-400" />,
  MySQL: <MysqlIcon className="w-6 h-6 text-cobalt-700 dark:text-cobalt-400" />,
  Git: <GitIcon className="w-6 h-6 text-orange-600 dark:text-orange-500" />,
  GitHub: <GithubIcon className="w-6 h-6 text-stone-800 dark:text-stone-200" />,
  VSCode: <VscodeIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Antigravity: <AntigravityIcon className="w-6 h-6 text-violetAccent-600 dark:text-violetAccent-400" />
};

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  all: <Filter className="w-3.5 h-3.5" />,
  programming: <Code2 className="w-3.5 h-3.5" />,
  frontend: <Layers className="w-3.5 h-3.5" />,
  database: <Database className="w-3.5 h-3.5" />,
  tools: <Wrench className="w-3.5 h-3.5" />
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const filteredSkills = activeCategory === 'all'
    ? VERIFIED_SKILLS
    : VERIFIED_SKILLS.filter(s => s.category === activeCategory);

  return (
    <section 
      id="skills" 
      className="py-24 md:py-32 bg-stone-50/70 dark:bg-[#0E131F]/40 border-y border-stone-200/60 dark:border-stone-800/60 relative scroll-mt-20 overflow-hidden"
    >
      {/* Background Decorative Gradient Orbs */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-cobalt-500/5 dark:bg-cobalt-400/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violetAccent-500/5 dark:bg-violetAccent-400/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-14 md:mb-18">
          <SectionHeading
            badge="Technical Arsenal"
            title="Verified Technologies & Core Tooling"
            subtitle="An authentic showcase of languages, web fundamentals, database systems, and development tools actively utilized across software and hackathon projects."
            align="center"
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-cobalt-600 text-white shadow-sm shadow-cobalt-500/20 scale-[1.02]'
                    : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white border border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700'
                }`}
              >
                {CATEGORY_ICONS[cat.id]}
                <span>{cat.title}</span>
                <span 
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isActive 
                      ? 'bg-white/20 text-white' 
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill: SkillItem, idx: number) => {
              const isHovered = hoveredSkill === skill.id;

              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  onMouseEnter={() => setHoveredSkill(skill.id)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className={`group relative p-6 rounded-3xl bg-white dark:bg-stone-900 border transition-all duration-300 flex flex-col justify-between ${
                    isHovered
                      ? 'border-cobalt-400 dark:border-cobalt-600 shadow-md -translate-y-1'
                      : 'border-stone-200/90 dark:border-stone-800/90 shadow-xs hover:border-cobalt-300 dark:hover:border-cobalt-700'
                  }`}
                >
                  {/* Subtle Card Ambient Highlight */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cobalt-500/5 to-transparent rounded-bl-3xl pointer-events-none" />

                  <div>
                    {/* Top Row: Icon & Tag */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-800/80 border border-stone-200/70 dark:border-stone-700/70 group-hover:scale-105 group-hover:bg-cobalt-50/50 dark:group-hover:bg-cobalt-950/40 transition-all duration-300">
                        {TECH_ICONS[skill.iconName]}
                      </div>

                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800/60 border border-stone-200/50 dark:border-stone-700/50">
                        {skill.tag}
                      </span>
                    </div>

                    {/* Technology Name */}
                    <h3 className="text-lg font-bold text-stone-900 dark:text-white group-hover:text-cobalt-600 dark:group-hover:text-cobalt-400 transition-colors">
                      {skill.name}
                    </h3>

                    {/* Category Label Subtitle */}
                    <span className="text-[11px] font-mono text-cobalt-600 dark:text-cobalt-400 font-semibold block mt-0.5 mb-2.5">
                      {skill.categoryLabel}
                    </span>

                    {/* Factual Purpose Description */}
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  {/* Card Micro-Telemetry Footnote */}
                  <div className="mt-6 pt-3.5 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between font-mono text-[11px] text-stone-400">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt-600 dark:bg-cobalt-400" />
                      <span>Verified Stack</span>
                    </span>
                    <span className="text-cobalt-600 dark:text-cobalt-400 font-semibold group-hover:translate-x-0.5 transition-transform">
                      Active
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Factual Integrity Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-800/80 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xs"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cobalt-50 dark:bg-cobalt-950/80 text-cobalt-600 dark:text-cobalt-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white">
                Strict Engineering Integrity
              </h4>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                Every listed technology represents active, hands-on usage in code repositories, academic coursework, and hackathon prototypes.
              </p>
            </div>
          </div>

          <div className="shrink-0 font-mono text-xs font-semibold px-3 py-1.5 rounded-xl bg-warm-100/70 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 border border-stone-200/60 dark:border-stone-700/60">
            8 Verified Technologies
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
