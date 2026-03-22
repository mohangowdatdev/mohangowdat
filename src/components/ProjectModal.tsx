import { useEffect } from 'react';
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
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />

          {/* Modal - slides up from bottom */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed bottom-0 left-0 right-0 z-50 h-[85vh] sm:h-[80vh] md:h-[78vh] rounded-t-2xl sm:rounded-t-3xl border border-border border-b-0 bg-card flex flex-col shadow-2xl"
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full bg-muted-foreground/20" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between p-4 sm:p-6 md:p-8 border-b border-border/50 shrink-0">
              <div className="flex items-start gap-3 sm:gap-4 min-w-0 flex-1">
                <div className="p-2 sm:p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                  <project.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 sm:gap-3 mb-1 flex-wrap">
                    <h2 className="font-display text-lg sm:text-2xl md:text-3xl text-foreground truncate">{project.title}</h2>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium shrink-0 ${
                      project.category === 'enterprise' ? 'bg-primary/10 text-primary' : 'status-beta'
                    }`}>
                      {project.category === 'enterprise' ? 'Enterprise' : project.status}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-primary/70 font-medium">{project.subtitle}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground font-mono mt-1">{project.duration}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg border border-border hover:bg-muted transition-colors shrink-0 ml-2"
                aria-label="Close"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="overflow-y-auto flex-1 overscroll-contain -webkit-overflow-scrolling-touch">
              <div className="p-4 sm:p-6 md:p-8">
                <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">

                  {/* Metrics strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border/50 text-center">
                        <div className="font-display text-xl sm:text-2xl text-primary font-semibold">{m.value}</div>
                        <div className="text-[10px] sm:text-[11px] text-muted-foreground mt-1">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* The Real Story */}
                  <div className="p-4 sm:p-5 bg-primary/5 border border-primary/15 rounded-xl">
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2">
                      The Real Story
                    </h3>
                    <p className="text-xs sm:text-sm text-foreground/80 italic leading-relaxed">{project.personalNote}</p>
                  </div>

                  {/* Context & Challenge */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2 sm:mb-3">Context</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{project.context}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2 sm:mb-3">Challenge</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{project.challenge}</p>
                    </div>
                  </div>

                  {/* Why This Exists */}
                  <div>
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2 sm:mb-3">Why This Exists</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{project.whyBuilding}</p>
                  </div>

                  {/* Approach */}
                  <div>
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-3 sm:mb-4">Technical Approach</h3>
                    <ul className="space-y-2.5 sm:space-y-3">
                      {project.approach.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 sm:gap-3">
                          <span className="font-mono text-[10px] sm:text-xs text-primary/40 mt-0.5 shrink-0 w-5">{String(i + 1).padStart(2, '0')}</span>
                          <span className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Architecture Principles */}
                  <div className="p-4 sm:p-5 rounded-xl border border-border bg-muted/30">
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-3 sm:mb-4">Architecture Principles</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {project.architecturePrinciples.map((p, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary/50 mt-0.5 shrink-0" />
                          <span className="text-xs sm:text-sm text-foreground/80">{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stack */}
                  <div>
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-3 sm:mb-4">Technology Stack</h3>
                    <div className="space-y-3 sm:space-y-4">
                      {project.stack.map((group) => (
                        <div key={group.category}>
                          <p className="text-[10px] text-muted-foreground/60 uppercase tracking-wider mb-1.5 sm:mb-2">{group.category}</p>
                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {group.tools.map((tool) => (
                              <span key={tool} className="px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-mono bg-muted border border-border/50 text-muted-foreground rounded-lg hover:border-primary/30 hover:text-foreground transition-colors">
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Outcome */}
                  <div className="p-4 sm:p-6 bg-primary/5 border border-primary/20 rounded-xl">
                    <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-primary mb-2 sm:mb-3">Outcome & Impact</h3>
                    <p className="text-xs sm:text-sm text-foreground font-medium leading-relaxed">{project.outcome}</p>
                  </div>

                  {/* Links */}
                  {project.links && project.links.length > 0 && (
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg border border-border hover:border-primary/30 hover:bg-primary/5 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Bottom padding for safe scroll */}
                  <div className="h-4" />
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
