import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  LIFEOS_ARCHITECTURE,
  LIFEOS_DESIGN_PATTERNS,
  LIFEOS_FOUNDER_NOTE,
  LIFEOS_MODULES,
  LIFEOS_ROADMAP,
} from "../../data/lifeos";

type Props = {
  open: boolean;
  onClose: () => void;
};

const sectionEyebrow = "font-mono text-[10px] uppercase tracking-[0.22em] text-primary";

function FlowConnector({ active }: { active: boolean }) {
  return (
    <div className="relative flex h-8 shrink-0 justify-center">
      <div
        className={`h-full w-px transition-colors duration-300 ${
          active ? "bg-gradient-to-b from-primary/60 via-primary to-primary/50" : "bg-border/80"
        }`}
      />
    </div>
  );
}

export function LifeOSModal({ open, onClose }: Props) {
  const reduced = useReducedMotion();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [archIndex, setArchIndex] = useState(0);

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [open, onKeyDown]);

  const sectionMotion = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-8%" },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex flex-col"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.22 }}
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-[rgba(4,8,18,0.72)] backdrop-blur-xl"
            aria-label="Close LifeOS"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={reduced ? false : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: "spring", damping: 34, stiffness: 320 }}
            className="relative z-10 mx-3 my-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.08] shadow-[0_32px_120px_rgba(0,0,0,0.55)] sm:mx-5 sm:my-5 sm:rounded-3xl"
            style={{
              background:
                "linear-gradient(165deg, rgba(18,26,42,0.92) 0%, rgba(8,12,22,0.96) 45%, rgba(12,20,36,0.94) 100%)",
            }}
          >
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-border/60 px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary/15 text-primary">
                  <Sparkles className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className={sectionEyebrow}>Flagship vision</p>
                  <h2 id={titleId} className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    LifeOS
                  </h2>
                </div>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="btn-liquid-secondary shrink-0 rounded-xl p-2.5 text-muted"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-10 pt-6 sm:px-8 sm:pb-12 sm:pt-8">
              <div className="mx-auto max-w-3xl space-y-14 sm:space-y-16 lg:max-w-4xl">
                {/* Vision */}
                <motion.section {...sectionMotion} className="text-center">
                  <p className={sectionEyebrow}>Vision</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    LifeOS
                  </h3>
                  <p className="mt-2 font-display text-lg text-primary sm:text-xl">
                    The Operating System For Your Life
                  </p>
                  <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    LifeOS is an AI-powered platform that helps individuals manage every aspect of life from a
                    single dashboard. The goal is to eliminate scattered apps and provide a unified system for
                    productivity, finances, health, learning, career growth, goals, and personal knowledge
                    management.
                  </p>
                </motion.section>

                {/* Problem */}
                <motion.section {...sectionMotion} className="glass-card rounded-2xl p-5 sm:p-7">
                  <p className={sectionEyebrow}>Problem</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">Modern life is fragmented.</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">Users manage:</p>
                  <ul className="mt-4 space-y-2.5 text-sm text-muted sm:text-base">
                    {[
                      "Tasks in one app",
                      "Notes in another",
                      "Finances elsewhere",
                      "Health tracking separately",
                      "Learning progress manually",
                    ].map((line) => (
                      <li key={line} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                    This creates context switching and loss of personal insights.{" "}
                    <span className="font-medium text-foreground">LifeOS aims to solve this.</span>
                  </p>
                </motion.section>

                {/* Solution */}
                <motion.section {...sectionMotion} className="glass-card rounded-2xl p-5 sm:p-7">
                  <p className={sectionEyebrow}>Solution</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                    A central intelligence layer
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    LifeOS creates a central intelligence layer for life management. The platform connects
                    multiple domains and provides AI-driven recommendations, tracking, insights, and automation.
                  </p>
                </motion.section>

                {/* Planned modules */}
                <motion.section {...sectionMotion}>
                  <p className={sectionEyebrow}>Planned modules</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">Product surface</h3>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {LIFEOS_MODULES.map((m, i) => (
                      <motion.div
                        key={m.title}
                        initial={reduced ? false : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: reduced ? 0 : i * 0.04 }}
                        className="glass-surface rounded-xl border border-white/[0.06] p-4 sm:p-5"
                      >
                        <p className="font-display text-sm font-semibold text-foreground">{m.title}</p>
                        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                          {m.items.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-secondary" aria-hidden />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>

                {/* Architecture */}
                <motion.section {...sectionMotion}>
                  <p className={sectionEyebrow}>Technical architecture</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">Interactive stack view</h3>
                  <p className="mt-2 text-xs text-muted sm:text-sm">
                    Tap a layer to focus the path — crisp diagram surface (no heavy blur).
                  </p>
                  <div
                    className="technical-panel mt-6 rounded-2xl p-5 sm:p-7"
                    role="list"
                    aria-label="LifeOS architecture layers"
                  >
                    <div className="mx-auto flex max-w-md flex-col items-center">
                      {LIFEOS_ARCHITECTURE.map((layer, i) => (
                        <div key={layer.title} className="flex w-full flex-col items-center">
                          <button
                            type="button"
                            onClick={() => setArchIndex(i)}
                            className={`technical-node w-full max-w-sm rounded-xl border px-4 py-3 text-left transition-all duration-300 sm:px-5 ${
                              archIndex === i
                                ? "border-primary/45 ring-1 ring-primary/25 shadow-[0_0_24px_rgba(14,165,233,0.12)]"
                                : "border-border/80 opacity-[0.85] hover:border-primary/30 hover:opacity-100"
                            }`}
                          >
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                              {layer.title}
                            </p>
                            <ul className="mt-2 space-y-1">
                              {layer.lines.map((line) => (
                                <li key={line} className="text-[12px] text-foreground sm:text-[13px]">
                                  {line}
                                </li>
                              ))}
                            </ul>
                          </button>
                          {i < LIFEOS_ARCHITECTURE.length - 1 && (
                            <FlowConnector active={archIndex === i || archIndex === i + 1} />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.section>

                {/* Design patterns */}
                <motion.section {...sectionMotion}>
                  <p className={sectionEyebrow}>Design patterns</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">Engineering discipline</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {LIFEOS_DESIGN_PATTERNS.map((p, i) => (
                      <motion.span
                        key={p}
                        initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.25, delay: reduced ? 0 : i * 0.02 }}
                        className="glass-badge rounded-lg px-3 py-1.5 font-mono text-[11px] text-foreground/90"
                      >
                        {p}
                      </motion.span>
                    ))}
                  </div>
                </motion.section>

                {/* Impact */}
                <motion.section {...sectionMotion} className="grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      title: "Personal level",
                      body: "Single source of truth for life management.",
                    },
                    {
                      title: "Professional level",
                      body: "Demonstrates architecture, scalability, AI integration, software engineering, and product thinking.",
                    },
                    {
                      title: "Engineering level",
                      bullets: [
                        "ASP.NET Core",
                        "React",
                        "System design",
                        "Cloud architecture",
                        "AI integration",
                        "Distributed systems concepts",
                      ],
                    },
                  ].map((block) => (
                    <div key={block.title} className="glass-card rounded-xl p-4 sm:p-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{block.title}</p>
                      {"bullets" in block && block.bullets ? (
                        <ul className="mt-2 space-y-1.5 text-sm text-muted">
                          {block.bullets.map((b) => (
                            <li key={b} className="flex gap-2">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm leading-relaxed text-muted">{block.body}</p>
                      )}
                    </div>
                  ))}
                </motion.section>

                {/* Roadmap */}
                <motion.section {...sectionMotion}>
                  <p className={sectionEyebrow}>Roadmap</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">Phased delivery</h3>
                  <div className="mt-6 overflow-x-auto pb-2">
                    <div className="flex min-w-[min(100%,720px)] gap-3 sm:min-w-0 sm:justify-between">
                      {LIFEOS_ROADMAP.map((r, i) => (
                        <motion.div
                          key={r.phase}
                          initial={reduced ? false : { opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: reduced ? 0 : i * 0.07 }}
                          className="glass-surface min-w-[9.5rem] flex-1 rounded-xl border border-white/[0.06] p-3 sm:min-w-0 sm:p-4"
                        >
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-secondary">
                            {r.phase}
                          </p>
                          <ul className="mt-2 space-y-1 text-[11px] text-muted sm:text-xs">
                            {r.items.map((it) => (
                              <li key={it}>{it}</li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.section>

                {/* Founder note */}
                <motion.section {...sectionMotion} className="glass-card rounded-2xl border border-primary/20 p-6 sm:p-8">
                  <p className={sectionEyebrow}>Why I am building this</p>
                  <blockquote className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {LIFEOS_FOUNDER_NOTE.split("\n\n").map((para, idx) => (
                      <p key={idx} className={idx > 0 ? "mt-4" : ""}>
                        {para}
                      </p>
                    ))}
                  </blockquote>
                </motion.section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
