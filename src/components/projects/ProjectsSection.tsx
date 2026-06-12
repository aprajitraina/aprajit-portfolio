import { motion, useReducedMotion } from "framer-motion";
import { PROJECTS } from "../../data/site";
import { Section } from "../layout/Section";
import { PersonalReposGrid } from "./PersonalReposGrid";

export function ProjectsSection() {
  const reduced = useReducedMotion();

  return (
    <Section id="projects" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
            Case studies
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Featured projects
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Architecture-first narratives focused on integration patterns, modernization, and
            measurable engineering outcomes.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.45, delay: reduced ? 0 : i * 0.06 }}
              className="flex flex-col rounded-2xl border border-border bg-surface/60 p-6"
            >
              <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>

              <div className="mt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Highlights
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {p.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-md border border-border bg-bg/60 px-2 py-1 font-mono text-[11px] text-foreground/90"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Business impact
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-muted">
                  {p.impact.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="text-success">▹</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-20 border-t border-border pt-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
              GitHub
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Personal projects
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted">
            Public repositories from GitHub—click a card for a structured brief (stack, how it works, and
            honest scope). Extended copy lives in{" "}
            <code className="rounded bg-raised px-1 font-mono text-[13px] text-foreground">repoBriefs.ts</code>
            .
            </p>
          </div>
          <div className="mt-10">
            <PersonalReposGrid />
          </div>
        </div>
      </div>
    </Section>
  );
}
