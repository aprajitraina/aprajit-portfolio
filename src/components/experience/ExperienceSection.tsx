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
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {EXPERIENCE.role} at {EXPERIENCE.company} — structured by major engagements from my resume.
          </p>
        </div>

        <div className="relative mt-8 max-w-none space-y-6">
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
              </div>
            </div>
          </motion.div>

          {EXPERIENCE.engagements.map((engagement, index) => (
            <motion.div
              key={engagement.title}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.4, delay: reduced ? 0 : index * 0.04 }}
              className="glass-card relative ml-0 rounded-2xl p-5 sm:ml-6 sm:p-6"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-bg/80 sm:h-7 sm:w-7">
                  <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-display text-base font-semibold text-foreground sm:text-lg">
                    {engagement.title}
                  </h4>
                  <p className="mt-1 font-mono text-[11px] text-muted sm:text-xs">{engagement.duration}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {engagement.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="glass-badge px-2 py-0.5 font-mono text-[10px] text-foreground/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-4 space-y-2.5 text-[13px] leading-snug text-muted sm:text-sm sm:leading-relaxed">
                    {engagement.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardSection>
  );
}
