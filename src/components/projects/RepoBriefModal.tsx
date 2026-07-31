import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef } from "react";
import type { GitHubRepoSummary } from "../../types/githubRepo";
import { getRepoBrief } from "../../data/repoBriefs";

type Props = {
  repo: GitHubRepoSummary | null;
  onClose: () => void;
};

export function RepoBriefModal({ repo, onClose }: Props) {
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
    if (!repo) return;
    document.addEventListener("keydown", onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [repo, onKeyDown]);

  const brief = repo ? getRepoBrief(repo.name) : null;

  return (
    <AnimatePresence>
      {repo && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
            aria-label="Close project details"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 16 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative z-10 flex max-h-[min(92vh,720px)] w-full max-w-lg flex-col rounded-t-2xl border border-border bg-surface shadow-[var(--shadow-panel)] sm:max-h-[85vh] sm:rounded-2xl"
          >
            <header className="flex shrink-0 items-start justify-between gap-3 border-b border-border px-5 py-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-secondary">
                  Project brief
                </p>
                <h2 id={titleId} className="mt-1 font-display text-lg font-semibold text-foreground">
                  {brief?.title ?? repo.name}
                </h2>
                {brief?.subtitle && (
                  <p className="mt-1 text-xs text-muted">{brief.subtitle}</p>
                )}
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-lg border border-border p-2 text-muted transition-colors hover:border-primary/40 hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 text-sm leading-relaxed">
              {brief ? (
                <>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-secondary">
                      {brief.statusLabel}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-muted">{brief.scopeNote}</p>

                  <h3 className="mt-6 font-display text-xs font-semibold uppercase tracking-wider text-foreground">
                    What I tried (different)
                  </h3>
                  <p className="mt-2 text-muted">{brief.triedDifferent}</p>

                  <h3 className="mt-6 font-display text-xs font-semibold uppercase tracking-wider text-foreground">
                    What it does
                  </h3>
                  <ul className="mt-2 list-inside list-disc space-y-1.5 text-muted">
                    {brief.summary.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>

                  <h3 className="mt-6 font-display text-xs font-semibold uppercase tracking-wider text-foreground">
                    Tech stack
                  </h3>
                  <div className="mt-2 overflow-hidden rounded-xl border border-border">
                    <table className="w-full text-left text-xs">
                      <tbody>
                        {brief.techStack.map((row, idx) => (
                          <tr
                            key={`${row.layer}-${idx}`}
                            className="border-t border-border first:border-t-0"
                          >
                            <th className="w-[32%] bg-bg/50 px-3 py-2 font-mono font-medium text-muted">
                              {row.layer}
                            </th>
                            <td className="px-3 py-2 text-muted">{row.tech}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <h3 className="mt-6 font-display text-xs font-semibold uppercase tracking-wider text-foreground">
                    How it works
                  </h3>
                  <p className="mt-2 text-muted">{brief.working}</p>
                </>
              ) : (
                <>
                  <p className="text-muted">
                    {repo.description?.trim() || "No extended brief yet—open the repository for source and commits."}
                  </p>
                  <p className="mt-3 text-xs text-muted">
                    Add a keyed entry in{" "}
                    <code className="rounded bg-raised px-1 font-mono text-[10px] text-foreground">
                      src/data/repoBriefs.ts
                    </code>{" "}
                    to show stack, scope, and narrative here.
                  </p>
                </>
              )}
            </div>

            <footer className="shrink-0 border-t border-border px-5 py-3">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-bg/50 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-surface"
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
                Open on GitHub
              </a>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
