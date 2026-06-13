import { motion, useReducedMotion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "../../data/site";
import { DashboardSection } from "../layout/DashboardSection";

function credentialLinkLabel(url: string): string {
  const u = url.toLowerCase();
  if (u.includes(".pdf")) return "View completion certificate (PDF)";
  if (u.includes("credly.com")) return "View badge on Credly";
  if (u.includes("anthropic.com")) return "Anthropic learning resources";
  if (u.includes("github.com")) return "View project on GitHub";
  return "View certificate";
}

export function CertificationsSection() {
  const reduced = useReducedMotion();

  return (
    <DashboardSection id="certifications">
      <div>
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">Learning dashboard</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Certifications
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Progress and direction — not a trophy wall. Each entry includes issuer context and proof where
            available.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
          {CERTIFICATIONS.map((c, i) => (
            <motion.div
              key={c.title + c.subtitle}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: reduced ? 0 : i * 0.06 }}
              className="glass-card relative overflow-hidden rounded-2xl p-6 transition-[box-shadow] duration-300"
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
              <p className="mt-4 text-sm leading-snug text-muted">{c.meta}</p>
              {c.certificateImage && (
                <a
                  href={c.certificateImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block overflow-hidden rounded-lg border border-border ring-1 ring-border/60 transition-opacity hover:opacity-95"
                >
                  <img
                    src={c.certificateImage}
                    alt={`${c.title} — ${c.subtitle}: certificate of completion`}
                    className="max-h-56 w-full bg-bg/40 object-contain object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              )}
              {(c.certificateUrl || c.repoUrl) && (
                <div className="mt-4 flex flex-col gap-3">
                  {c.certificateUrl && (
                    <a
                      href={c.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-secondary"
                    >
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
                      {credentialLinkLabel(c.certificateUrl)}
                    </a>
                  )}
                  {c.repoUrl && (
                    <a
                      href={c.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-secondary"
                    >
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
                      {credentialLinkLabel(c.repoUrl)}
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardSection>
  );
}
