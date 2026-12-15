import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Layers,
  Cpu,
  AlertCircle,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  Compass,
  Lightbulb,
  Check,
  ArrowRight,
  AlertTriangle
} from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import { Project } from '../../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isPrototype = project.status === 'Prototype';
  const hasThreeTiers = Boolean(project.prototypeFeatures && project.prototypeFeatures.length > 0);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-stone-950/70 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-stone-900 rounded-3xl shadow-2xl border border-stone-200/90 dark:border-stone-800 overflow-hidden flex flex-col z-10 my-auto"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-stone-100 dark:border-stone-800 flex items-start justify-between bg-stone-50/70 dark:bg-stone-900/70">
            <div className="pr-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-cobalt-50 dark:bg-cobalt-950/80 text-cobalt-700 dark:text-cobalt-300 border border-cobalt-200/60 dark:border-cobalt-800/60">
                  {project.category}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                    isPrototype
                      ? 'bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/60'
                      : 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60'
                  }`}
                >
                  {project.status}
                </span>
                {project.featured && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-violetAccent-50 dark:bg-violetAccent-950/80 text-violetAccent-700 dark:text-violetAccent-300 border border-violetAccent-200/60 dark:border-violetAccent-800/60">
                    Flagship Case Study
                  </span>
                )}
              </div>

              <h2 id="case-study-title" className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-xs sm:text-sm text-cobalt-600 dark:text-cobalt-400 mt-1 font-semibold">
                {project.tagline}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2.5 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors shrink-0"
              aria-label="Close case study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-7 custom-scrollbar">
            
            {/* Context Callout */}
            {project.context && (
              <div className="p-4 rounded-2xl bg-cobalt-50/60 dark:bg-cobalt-950/30 border border-cobalt-200/60 dark:border-cobalt-900/60 flex items-start gap-3">
                <Compass className="w-5 h-5 text-cobalt-600 dark:text-cobalt-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  <span className="font-bold text-cobalt-900 dark:text-cobalt-300 mr-1.5 font-mono text-[11px] uppercase tracking-wide">
                    Project Context:
                  </span>
                  {project.context}
                </div>
              </div>
            )}

            {/* Visual Architecture Diagram Showcase */}
            {project.image && (
              <div className="rounded-2xl overflow-hidden border border-stone-200/90 bg-warm-50 shadow-xs dark:border-stone-800 dark:bg-stone-900/80">
                <div className="px-4 py-2.5 border-b border-stone-200/70 dark:border-stone-800/80 flex items-center justify-between text-xs font-mono text-stone-500 dark:text-stone-400 bg-stone-100/60 dark:bg-stone-800/50">
                  <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] text-stone-700 dark:text-stone-300">
                    <Layers className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-400" />
                    Architecture &amp; Topology Schematic
                  </span>
                  <span className="text-[10px] text-stone-400 dark:text-stone-500">
                    {isPrototype ? 'Prototype Model' : 'Implemented System'}
                  </span>
                </div>
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-72 flex items-center justify-center p-3 bg-white dark:bg-stone-900">
                  <img
                    src={project.image}
                    alt={`${project.title} Architecture Schematic`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}

            {/* Verified Metrics Grid (if genuine metrics exist) */}
            {project.metrics && project.metrics.length > 0 && (
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-stone-400 font-mono mb-2.5">
                  Model Evaluation & System Reference Values
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-warm-100/60 dark:bg-stone-800/40 border border-stone-200/60 dark:border-stone-800">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="text-center sm:text-left">
                      <span className="block text-xl sm:text-2xl font-black font-mono text-cobalt-600 dark:text-cobalt-400">
                        {m.value}
                      </span>
                      <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40">
                <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs uppercase font-mono mb-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>The Engineering Problem</span>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase font-mono mb-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{isPrototype ? 'The Proposed Solution' : 'The Implemented Solution'}</span>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Architecture Details Breakdown */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 font-mono mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cobalt-600 dark:text-cobalt-400" />
                <span>Architecture &amp; System Design Breakdown</span>
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {project.architectureDetails.map((item, idx) => {
                  const colonIndex = item.indexOf(':');
                  const hasTitle = colonIndex > 0;
                  const title = hasTitle ? item.substring(0, colonIndex) : null;
                  const content = hasTitle ? item.substring(colonIndex + 1).trim() : item;

                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200/60 dark:border-stone-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cobalt-600 dark:text-cobalt-400 shrink-0 mt-0.5" />
                      <div className="leading-relaxed">
                        {title && (
                          <strong className="block text-stone-900 dark:text-white font-semibold mb-1">
                            {title}
                          </strong>
                        )}
                        <span>{content}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Technical Workflow (Message Lifecycle / Operational Pipeline) */}
            {project.workflow && project.workflow.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 font-mono mb-3 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-cobalt-600 dark:text-cobalt-400" />
                  <span>Technical Workflow — Step-by-Step Message Lifecycle</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                  {project.workflow.map((item) => (
                    <div
                      key={item.step}
                      className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200/60 dark:border-stone-800 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-1.5 mb-2">
                          <span className="w-5 h-5 rounded-full text-[10px] font-mono font-bold bg-cobalt-600 text-white flex items-center justify-center shrink-0">
                            {item.step}
                          </span>
                          <span className="text-xs font-bold text-stone-900 dark:text-white font-mono truncate">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-600 dark:text-stone-300 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Implementation Classification */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 font-mono mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cobalt-600 dark:text-cobalt-400" />
                <span>Implementation Classification &amp; Capability Audit</span>
              </h4>

              {hasThreeTiers ? (
                /* 3-Tier Grid for Prototype with Proof of Concept */
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {/* Tier 1: Implemented & Verified */}
                  <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/40 border border-stone-200/70 dark:border-stone-800 flex flex-col">
                    <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase font-mono mb-3">
                      <Check className="w-3.5 h-3.5" />
                      <span>Implemented &amp; Verified</span>
                    </div>
                    <ul className="space-y-2">
                      {project.implementedFeatures?.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                          <span className="leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tier 2: Prototype / Proof of Concept */}
                  <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/40 border border-stone-200/70 dark:border-stone-800 flex flex-col">
                    <div className="flex items-center gap-1.5 text-cobalt-700 dark:text-cobalt-400 font-bold text-xs uppercase font-mono mb-3">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>Prototype / Proof of Concept</span>
                    </div>
                    <ul className="space-y-2">
                      {project.prototypeFeatures?.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-cobalt-500 shrink-0 mt-1.5" />
                          <span className="leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tier 3: Planned / Future Roadmap */}
                  <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/40 border border-stone-200/70 dark:border-stone-800 flex flex-col">
                    <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase font-mono mb-3">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Planned / Future Roadmap</span>
                    </div>
                    <ul className="space-y-2">
                      {project.plannedFeatures?.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-stone-600 dark:text-stone-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                          <span className="leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                /* 2-Tier Grid for Working Projects */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Implemented Features */}
                  {project.implementedFeatures && project.implementedFeatures.length > 0 && (
                    <div className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/40 border border-stone-200/70 dark:border-stone-800 flex flex-col">
                      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase font-mono mb-3">
                        <Check className="w-4 h-4" />
                        <span>Implemented &amp; Verified</span>
                      </div>
                      <ul className="space-y-2.5">
                        {project.implementedFeatures.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                            <span className="leading-relaxed">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Planned Features */}
                  {project.plannedFeatures && project.plannedFeatures.length > 0 && (
                    <div className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/40 border border-stone-200/70 dark:border-stone-800 flex flex-col">
                      <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase font-mono mb-3">
                        <Clock className="w-4 h-4" />
                        <span>Planned / Future Roadmap</span>
                      </div>
                      <ul className="space-y-2.5">
                        {project.plannedFeatures.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                            <span className="leading-relaxed">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Technical Limitations & Unresolved Challenges */}
            {project.limitations && project.limitations.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 font-mono mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Technical Limitations &amp; Unresolved Engineering Boundaries</span>
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {project.limitations.map((lim, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 text-xs sm:text-sm text-stone-700 dark:text-stone-300 flex items-start gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                      <span className="leading-relaxed">{lim}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Engineering Challenges & Learnings */}
            {project.challenges && project.challenges.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 font-mono mb-3 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Engineering Challenges &amp; Key Decisions</span>
                </h4>
                <div className="space-y-2.5">
                  {project.challenges.map((c, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-warm-50 dark:bg-stone-800/40 border border-stone-200/60 dark:border-stone-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed"
                    >
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technologies Utilized */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 font-mono mb-2.5 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cobalt-600 dark:text-cobalt-400" />
                <span>Verified Technologies Used</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-200/80 dark:border-stone-700/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="p-5 sm:p-6 border-t border-stone-100 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-900/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
                Project status:
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold ${
                  isPrototype
                    ? 'bg-amber-100/70 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-emerald-100/70 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                }`}
              >
                {isPrototype ? 'Hackathon prototype' : 'Working implementation'}
              </span>
            </div>

            <div className="flex items-center gap-3">
{project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
              >
                <GithubIcon className="h-4 w-4" />
                <span>View repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default ProjectModal;