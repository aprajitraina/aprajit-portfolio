import { motion, useReducedMotion } from "framer-motion";
import { Building2 } from "lucide-react";
import { EXPERIENCE } from "../../data/site";
import { Section } from "../layout/Section";

export function ExperienceSection() {
  const reduced = useReducedMotion();

  return (
    <Section id="experience" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
            Track record
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Professional experience
          </h2>
        </div>

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div
            className="absolute left-[11px] top-2 bottom-2 w-px bg-border sm:left-[15px]"
            aria-hidden
          />
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="relative rounded-2xl border border-border bg-surface/70 p-6 sm:p-8"
          >
            <div className="flex items-start gap-4">
              <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-primary">
                <Building2 className="h-4 w-4" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {EXPERIENCE.company}
                </h3>
                <p className="mt-1 text-sm font-medium text-secondary">{EXPERIENCE.role}</p>
                <p className="mt-2 font-mono text-xs text-muted">
                  {EXPERIENCE.duration} · {EXPERIENCE.location}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-muted">
                  {EXPERIENCE.achievements.map((a) => (
                    <li key={a} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
