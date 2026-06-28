import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "../../data/site";
import { DashboardSection } from "../layout/DashboardSection";

export function EducationSection() {
  const reduced = useReducedMotion();

  return (
    <DashboardSection id="education">
      <div className="max-w-none">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">Foundation</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Education
          </h2>
        </div>

        <div className="mt-8 space-y-4">
          {EDUCATION.map((entry, i) => (
            <motion.div
              key={entry.qualification + entry.duration}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: reduced ? 0 : i * 0.06 }}
              className="glass-card rounded-2xl p-5 transition-[box-shadow] duration-300 sm:p-6"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-semibold text-foreground">{entry.qualification}</h3>
                  {entry.stream ? (
                    <p className="mt-1 text-sm text-muted">{entry.stream}</p>
                  ) : null}
                  <p className="mt-1 text-sm font-medium text-secondary">{entry.institution}</p>
                  <p className="mt-1 text-sm text-muted">
                    {entry.location} · {entry.duration}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardSection>
  );
}
