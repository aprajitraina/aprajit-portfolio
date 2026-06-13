import { motion, useReducedMotion } from "framer-motion";
import { Building2 } from "lucide-react";
import { EXPERIENCE } from "../../data/site";
import { DashboardSection } from "../layout/DashboardSection";

export function ExperienceSection() {
  const reduced = useReducedMotion();

  return (
    <DashboardSection id="experience">
      <div className="max-w-none">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">Track record</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Professional experience
          </h2>
        </div>

        <div className="relative mt-8 max-w-none">
          <div
            className="absolute left-[11px] top-2 bottom-2 w-px bg-border sm:left-[15px]"
            aria-hidden
          />
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="glass-card relative rounded-2xl p-5 transition-[box-shadow] duration-300 sm:p-6"
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-primary">
                <Building2 className="h-4 w-4" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                  {EXPERIENCE.company}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-secondary">{EXPERIENCE.role}</p>
                <p className="mt-1.5 font-mono text-[11px] text-muted sm:text-xs">
                  {EXPERIENCE.duration} · {EXPERIENCE.location}
                </p>
                <ul className="mt-4 grid gap-2 text-[13px] leading-snug text-muted sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2 sm:text-sm sm:leading-relaxed">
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
    </DashboardSection>
  );
}
