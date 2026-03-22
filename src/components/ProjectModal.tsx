import { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ArrowRight } from 'lucide-react';

export interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  category: 'enterprise' | 'indie';
  status: string;
  duration: string;
  icon: React.ComponentType<{ className?: string }>;
  context: string;
  challenge: string;
  approach: string[];
  architecturePrinciples: string[];
  outcome: string;
  personalNote: string;
  whyBuilding: string;
  metrics: { value: string; label: string }[];
  stack: { category: string; tools: string[] }[];
  tags: string[];
  links?: { label: string; href: string }[];
}

interface ProjectModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (project) {
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [project, handleKey]);

  const isOpen = !!project;

  return createPortal(
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="project-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60]"
          />
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && project && (
          <motion.div
            key="project-modal"
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '60%' }}
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="fixed bottom-0 left-0 right-0 z-[60] h-[80vh] sm:h-[78vh] md:h-[75vh] rounded-t-2xl border-t border-x border-border bg-card flex flex-col shadow-2xl"
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1 shrink-0 cursor-default" onClick={onClose}>
              <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between px-4 pb-4 sm:px-6 sm:pb-5 md:px-8 md:pb-6 border-b border-border/50 shrink-0">
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                  <project.icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-base sm:text-xl md:text-2xl text-foreground leading-tight">{project.title}</h2>
                  <p className="text-xs sm:text-sm text-primary/70 font-medium mt-0.5">{project.subtitle}</p>
                  <p className="text-[10px] text-muted-foreground font-mono mt-1">{project.duration}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 sm:p-2 rounded-lg border border-border hover:bg-muted transition-colors shrink-0 ml-2"
                aria-label="Close"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto overscroll-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
              <div className="p-4 sm:p-6 md:p-8">
                <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">

                  {/* Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="p-3 rounded-lg bg-muted/50 border border-border/50 text-center">
                        <div className="font-display text-lg sm:text-xl text-primary font-semibold">{m.value}</div>
                        <div className="text-[10px] text-muted-foreground mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* The Real Story */}
                  <div className="p-4 bg-primary/5 border border-primary/15 rounded-lg">
                    <h3 className="text-[10px] sm:text-xs font-mono font-medium uppercase tracking-wider text-primary mb-1.5">The Real Story</h3>
                    <p className="text-xs sm:text-sm text-foreground/80 italic leading-relaxed">{project.personalNote}</p>
                  </div>

                  {/* Context & Challenge */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-[10px] sm:text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">Context</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{project.context}</p>
                    </div>
                    <div>
                      <h3 className="text-[10px] sm:text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">Challenge</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{project.challenge}</p>
                    </div>
                  </div>

                  {/* Why */}
                  <div>
                    <h3 className="text-[10px] sm:text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">Why This Exists</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{project.whyBuilding}</p>
                  </div>

                  {/* Approach */}
                  <div>
                    <h3 className="text-[10px] sm:text-xs font-mono font-medium uppercase tracking-wider text-primary mb-3">Technical Approach</h3>
                    <ul className="space-y-2">
                      {project.approach.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono text-[10px] text-primary/40 mt-0.5 shrink-0 w-4">{String(i + 1).padStart(2, '0')}</span>
                          <span className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Architecture Principles */}
                  <div className="p-4 rounded-lg border border-border bg-muted/30">
                    <h3 className="text-[10px] sm:text-xs font-mono font-medium uppercase tracking-wider text-primary mb-3">Architecture Principles</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.architecturePrinciples.map((p, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <ArrowRight className="w-3 h-3 text-primary/50 mt-0.5 shrink-0" />
                          <span className="text-xs sm:text-sm text-foreground/80">{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stack */}
                  <div>
                    <h3 className="text-[10px] sm:text-xs font-mono font-medium uppercase tracking-wider text-primary mb-3">Technology Stack</h3>
                    <div className="space-y-3">
                      {project.stack.map((group) => (
                        <div key={group.category}>
                          <p className="text-[10px] text-muted-foreground/60 uppercase tracking-wider mb-1.5">{group.category}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {group.tools.map((tool) => (
                              <span key={tool} className="px-2 py-1 text-[10px] sm:text-xs font-mono bg-muted border border-border/50 text-muted-foreground rounded-md">
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Outcome */}
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <h3 className="text-[10px] sm:text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">Outcome & Impact</h3>
                    <p className="text-xs sm:text-sm text-foreground font-medium leading-relaxed">{project.outcome}</p>
                  </div>

                  {/* Links */}
                  {project.links && project.links.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border hover:border-primary/30 hover:bg-primary/5 text-xs text-muted-foreground hover:text-foreground transition-all"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Safe bottom space */}
                  <div className="h-6" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
};
