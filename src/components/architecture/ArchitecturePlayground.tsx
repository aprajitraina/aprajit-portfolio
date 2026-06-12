import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ARCHITECTURE_TABS } from "../../data/site";
import { Section } from "../layout/Section";

export function ArchitecturePlayground() {
  const [tab, setTab] = useState(0);
  const reduced = useReducedMotion();
  const active = ARCHITECTURE_TABS[tab];
  if (!active) return null;

  const layers = [...active.layers];

  return (
    <Section id="architecture" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
            Deep dive
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Engineering Architecture Playground
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Interactive views of how systems are structured, how requests move, and how modernization
            changes the topology—without leaving the browser.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-4" role="tablist" aria-label="Architecture scenarios">
            {ARCHITECTURE_TABS.map((t, i) => {
              const selected = i === tab;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  id={`arch-tab-${t.id}`}
                  aria-controls={`arch-panel-${t.id}`}
                  onClick={() => setTab(i)}
                  className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                    selected
                      ? "border-primary/50 bg-surface ring-1 ring-primary/25"
                      : "border-border bg-bg/40 hover:border-border hover:bg-surface/60"
                  }`}
                >
                  <span className="font-display text-sm font-semibold text-foreground">
                    {t.title}
                  </span>
                  <span className="mt-1 block text-xs text-muted">{t.subtitle}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id={`arch-panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`arch-tab-${active.id}`}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-border bg-surface/70 p-6 shadow-[var(--shadow-panel)]"
              >
                <div className="flex flex-col items-stretch gap-0">
                  {layers.map((layer, idx) => (
                    <div key={layer} className="flex flex-col items-center">
                      <motion.div
                        layout
                        initial={reduced ? false : { opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: reduced ? 0 : idx * 0.06 }}
                        className="w-full max-w-md rounded-xl border border-border bg-bg/50 px-4 py-3 text-center font-medium text-foreground"
                      >
                        {layer}
                      </motion.div>
                      {idx < layers.length - 1 && (
                        <div className="relative flex h-12 w-full items-center justify-center">
                          <div className="h-full w-px bg-gradient-to-b from-border via-primary/40 to-border" />
                          {!reduced && (
                            <motion.span
                              className="absolute h-2 w-2 rounded-full bg-primary shadow-[0_0_14px_rgba(0,120,212,0.6)]"
                              initial={{ y: -18, opacity: 0.3 }}
                              animate={{ y: 18, opacity: 1 }}
                              transition={{
                                duration: 1.8,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: idx * 0.2,
                              }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <ul className="mt-8 space-y-2 border-t border-border pt-6">
                  {active.notes.map((note) => (
                    <li
                      key={note}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                      {note}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
