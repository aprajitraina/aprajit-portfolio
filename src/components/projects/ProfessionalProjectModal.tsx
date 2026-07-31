import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Layers, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef } from "react";
import type { ProfessionalProject } from "../../data/site";

type Props = {
  project: ProfessionalProject | null;
  onClose: () => void;
};

export function ProfessionalProjectModal({ project, onClose }: Props) {
  const reduce = useReducedMotion();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!project) return;
    document.addEventListener("keydown", onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [project, onKeyDown]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.18 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-bg/85 backdrop-blur-md"
            aria-label="Close details"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", damping: 30, stiffness: 360 }}
            className="relative z-10 flex max-h-[min(90vh,640px)] w-full max-w-md flex-col overflow-hidden rounded-t-2xl shadow-[var(--shadow-panel)] ring-1 ring-primary/10 sm:max-h-[82vh] sm:rounded-2xl glass-card"
          >
            <header className="flex shrink-0 items-start justify-between gap-3 border-b border-border/80 px-5 py-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Professional</p>
                <h2 id={titleId} className="mt-1 font-display text-lg font-semibold leading-snug text-foreground">
                  {project.name}
                </h2>
                {project.duration ? (
                  <p className="mt-1 font-mono text-[10px] text-muted">{project.duration}</p>
                ) : null}
                <p className="mt-2 inline-flex items-center gap-1.5 glass-badge px-2 py-1 font-mono text-[10px] text-muted">
                  <Layers className="h-3 w-3 text-primary" aria-hidden />
                  {project.architectureBadge}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="btn-liquid-secondary rounded-lg p-2 text-muted"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              <p className="text-sm leading-relaxed text-muted">{project.detail.overview}</p>
              <h3 className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                Architecture
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.detail.architecture}</p>
              <h3 className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                My contributions
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-muted">
                {project.detail.contributions.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                Business impact
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-muted">
                {project.detail.impact.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
