import { motion, useReducedMotion } from "framer-motion";
import { SKILL_GROUPS } from "../../data/site";
import { Section } from "../layout/Section";

export function SkillsSection() {
  const reduced = useReducedMotion();

  return (
    <Section id="skills" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
            Capability map
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Skills
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Grouped by engineering discipline—no vanity meters, just the tools used to ship
            production software.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, i) => (
            <motion.div
              key={g.title}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.4, delay: reduced ? 0 : i * 0.04 }}
              className="rounded-2xl border border-border bg-surface/60 p-5"
            >
              <h3 className="font-display text-sm font-semibold text-foreground">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border/80 bg-bg/50 px-2.5 py-1 text-xs text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
