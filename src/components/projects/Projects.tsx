import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, BookOpen, Layers, CheckCircle2, Zap } from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import { FEATURED_PROJECTS } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectModal } from './ProjectModal';
import { Project } from '../../types';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = ['all', 'AI/ML', 'Systems & IoT'];

  const filteredProjects = activeCategory === 'all'
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Featured Work"
          title="Engineered Case Studies & Systems"
          subtitle="Two project case studies exploring energy-demand forecasting and resilient offline connectivity."
        />

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-cobalt-600 text-white shadow-sm'
                  : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white border border-stone-200 dark:border-stone-800'
              }`}
            >
              {cat === 'all' ? 'All Projects' : cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-white dark:bg-stone-900 rounded-3xl border border-stone-200/90 dark:border-stone-800/90 hover:border-cobalt-300 dark:hover:border-cobalt-700 shadow-sm hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Project Top Banner */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-cobalt-50 dark:bg-cobalt-950/80 text-cobalt-700 dark:text-cobalt-300 border border-cobalt-200/60 dark:border-cobalt-800/60">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-violetAccent-50 dark:bg-violetAccent-950/80 text-violetAccent-700 dark:text-violetAccent-300 border border-violetAccent-200/60 dark:border-violetAccent-800/60">
                        <Sparkles className="w-3 h-3" />
                        <span>Flagship</span>
                      </span>
                    )}
                  </div>

                  <span className="text-[11px] font-mono text-stone-400">
                    {project.status}
                  </span>
                </div>

                <div className="relative w-full h-48 mb-4 overflow-hidden rounded-t-3xl">
                    <img src={project.image?.startsWith("/") ? `${import.meta.env.BASE_URL}${project.image.slice(1)}` : project.image} alt={`${project.title} architecture illustration`} loading="lazy" decoding="async" width="600" height="400" className="h-full w-full object-contain bg-stone-50 dark:bg-stone-900" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white group-hover:text-cobalt-600 dark:group-hover:text-cobalt-400 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-1 text-xs sm:text-sm font-semibold text-cobalt-600 dark:text-cobalt-400">
                  {project.tagline}
                </p>

                <p className="mt-3 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-3">
                  {project.summary}
                </p>

                {/* Key Metrics Pill Row */}
                {project.metrics && project.metrics.length > 0 && (
                  <div className="mt-5 grid grid-cols-3 gap-2 py-3 px-4 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200/60 dark:border-stone-800">
                    {project.metrics.map(m => (
                      <div key={m.label} className="text-center">
                        <span className="block text-sm font-black font-mono text-cobalt-600 dark:text-cobalt-400">
                          {m.value}
                        </span>
                        <span className="text-[10px] text-stone-500 dark:text-stone-400 font-medium truncate block">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map(tech => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200/50 dark:border-stone-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="px-2 py-1 rounded-md text-[11px] font-mono text-stone-400">
                      +{project.techStack.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-4 border-t border-stone-100 dark:border-stone-800/80 bg-stone-50/50 dark:bg-stone-900/40 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-cobalt-600 dark:text-cobalt-400 hover:text-white hover:bg-cobalt-600 dark:hover:bg-cobalt-600 border border-cobalt-200 dark:border-cobalt-800 transition-all duration-200"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Case Study</span>
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} repository`}
                    className="rounded-xl border border-stone-200 p-2.5 text-stone-600 transition-colors hover:border-stone-400 hover:text-stone-950 dark:border-stone-800 dark:text-stone-300 dark:hover:text-white"
                    title="View project repository"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Case Study Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
}

export default Projects;
