import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import { FEATURED_PROJECTS } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectModal } from './ProjectModal';
import { Project } from '../../types';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const categories = ['all', 'AI/ML', 'Systems & IoT'];
  const filteredProjects = activeCategory === 'all' ? FEATURED_PROJECTS : FEATURED_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative scroll-mt-20 border-y border-stone-200/70 bg-white/45 py-24 dark:border-stone-800/70 dark:bg-white/[.015] md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[.2em] text-cobalt-700 dark:text-cobalt-300">02 / Selected work</p>
            <h2 className="text-4xl font-extrabold tracking-[-.055em] text-stone-950 dark:text-white sm:text-5xl">A few things I've built.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600 dark:text-stone-400">Engineering experiments shaped around real problems, practical constraints and what I learned while building.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button key={cat} type="button" onClick={() => setActiveCategory(cat)} aria-pressed={activeCategory === cat}
                className={`rounded-full border px-4 py-2 text-[11px] font-semibold transition-colors ${activeCategory === cat ? 'border-[#315BDC] bg-[#315BDC] text-white' : 'border-stone-200 bg-white/70 text-stone-600 hover:border-[#9db0ef] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'}`}>
                {cat === 'all' ? 'Everything' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article key={project.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: .5, delay: idx * .08 }}
              className="group flex flex-col overflow-hidden border border-stone-200/80 bg-white dark:border-stone-800 dark:bg-[#111925]">
              <div className="project-art relative flex h-56 items-center justify-center overflow-hidden border-b border-stone-100 bg-[#f0f3f8] p-5 dark:border-stone-800 dark:bg-[#172235] sm:h-64">
                <span className="absolute left-5 top-5 font-mono text-[9px] font-bold tracking-[.17em] text-stone-400">CASE / 0{idx + 1}</span>
                <span className="absolute right-5 top-5 font-mono text-[9px] font-bold uppercase tracking-widest text-stone-400">{project.category}</span>
                {project.image && <img src={project.image.startsWith('/') ? `${import.meta.env.BASE_URL}${project.image.slice(1)}` : project.image} alt={`${project.title} architecture illustration`} loading="lazy" decoding="async" width="600" height="400" className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.035]" />}
                <div className="pointer-events-none absolute bottom-4 left-5 font-mono text-[9px] uppercase tracking-[.16em] text-stone-400">ARADHY / ENGINEERING NOTES</div>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className={`inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.1em] ${project.status === 'Working' ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${project.status === 'Working' ? 'bg-emerald-500' : 'bg-amber-500'}`} />{project.status}
                  </span>
                  <span className="font-mono text-[9px] text-stone-400">{project.techStack.slice(0, 3).join(' · ')}</span>
                </div>
                <h3 className="text-2xl font-extrabold tracking-[-.04em] text-stone-950 transition-colors group-hover:text-[#315BDC] dark:text-white dark:group-hover:text-[#91a8ff]">{project.title}</h3>
                <p className="mt-2 text-xs font-semibold leading-6 text-[#315BDC] dark:text-[#91a8ff]">{project.tagline}</p>
                <p className="mt-4 text-sm leading-7 text-stone-600 dark:text-stone-300">{project.summary}</p>
                {project.metrics && project.metrics.length > 0 && (
                  <div className="mt-6 grid grid-cols-3 border-y border-stone-100 py-4 dark:border-stone-800">
                    {project.metrics.map((metric) => <div key={metric.label} className="pr-2"><strong className="block text-base font-bold tracking-tight text-stone-900 dark:text-white">{metric.value}</strong><span className="mt-1 block text-[9px] leading-4 text-stone-500 dark:text-stone-400">{metric.label}</span></div>)}
                  </div>
                )}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5 dark:border-stone-800">
                  <button type="button" onClick={() => setSelectedProject(project)} className="inline-flex items-center gap-2 text-xs font-bold text-stone-800 transition-colors hover:text-[#315BDC] dark:text-stone-100 dark:hover:text-[#91a8ff]"><BookOpen size={15} /> Read the case study <ArrowUpRight size={14} /></button>
                  {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} repository`} className="inline-flex items-center gap-2 text-[11px] font-semibold text-stone-500 transition-colors hover:text-[#315BDC] dark:text-stone-400"><GithubIcon className="h-4 w-4" /> Source code <ArrowUpRight size={13} /></a>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </section>
  );
}

export default Projects;
