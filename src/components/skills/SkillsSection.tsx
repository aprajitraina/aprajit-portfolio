import { motion, useReducedMotion } from "framer-motion";
import { SKILL_GROUPS } from "../../data/site";
import { DashboardSection } from "../layout/DashboardSection";

export function SkillsSection() {
  const reduced = useReducedMotion();

  return (
    <DashboardSection id="skills">
      <div>
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">Capability dashboard</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Skills
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Seven groups — languages, backend, frontend, architecture, data, cloud, and tools — aligned with my
            resume for quick recruiter scanning.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {SKILL_GROUPS.map((g, i) => (
            <motion.div
              key={g.title}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.4, delay: reduced ? 0 : i * 0.04 }}
              className="glass-card rounded-2xl p-5 transition-[box-shadow] duration-300"
            >
              <h3 className="font-display text-sm font-semibold text-foreground">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="glass-badge px-2.5 py-1 text-xs text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardSection>
  );
}
