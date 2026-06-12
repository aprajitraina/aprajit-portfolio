import { motion, useReducedMotion } from "framer-motion";
import { Award } from "lucide-react";
import { CERTIFICATIONS } from "../../data/site";
import { Section } from "../layout/Section";

export function CertificationsSection() {
  const reduced = useReducedMotion();

  return (
    <Section id="certifications" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
            Credentials
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Certifications
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((c, i) => (
            <motion.div
              key={c.title + c.subtitle}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: reduced ? 0 : i * 0.06 }}
              className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-surface to-bg p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                  <Award className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-foreground">{c.title}</p>
                  <p className="text-sm text-muted">{c.subtitle}</p>
                </div>
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-secondary">
                {c.meta}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
