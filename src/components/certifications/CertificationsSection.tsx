import { motion, useReducedMotion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { useState } from "react";
import { CERTIFICATIONS, type Certification } from "../../data/site";
import { DashboardSection } from "../layout/DashboardSection";

function credentialLinkLabel(url: string): string {
  const u = url.toLowerCase();
  if (u.includes(".pdf")) return "View completion certificate (PDF)";
  if (u.includes("credly.com")) return "View badge on Credly";
  if (u.includes("anthropic.com")) return "Anthropic learning resources";
  if (u.includes("github.com")) return "View project on GitHub";
  return "View certificate";
}

function CertificatePreview({ src, alt }: { src: string; alt: string }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <a
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 block h-36 overflow-hidden rounded-lg border border-border/80 bg-bg/50 sm:h-40"
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-contain object-top"
        loading="lazy"
        decoding="async"
        onError={() => setVisible(false)}
      />
    </a>
  );
}

function CertificationCard({
  c,
  i,
  reduced,
  compact = false,
}: {
  c: Certification;
  i: number;
  reduced: boolean;
  compact?: boolean;
}) {
  const hasImage = Boolean(c.certificateImage);
  const hasLinks = Boolean(c.certificateUrl || c.repoUrl);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: reduced ? 0 : i * 0.05 }}
      className={`glass-card rounded-xl p-4 sm:p-5 ${hasImage && !compact ? "flex flex-col" : ""}`}
    >
      <div className="flex items-start gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
          <Award className="h-4 w-4" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-semibold leading-snug text-foreground sm:text-base">{c.title}</p>
          <p className="mt-0.5 text-xs leading-snug text-muted sm:text-sm">{c.subtitle}</p>
          <p className="mt-1 text-xs leading-snug text-muted/90">{c.meta}</p>
        </div>
      </div>

      {hasImage && !compact ? (
        <CertificatePreview
          src={c.certificateImage!}
          alt={`${c.title} — ${c.subtitle}: certificate of completion`}
        />
      ) : null}

      {hasLinks && (
        <div className={`flex flex-col gap-1.5 ${hasImage && !compact ? "pt-3" : "mt-3"}`}>
          {c.certificateUrl && (
            <a
              href={c.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-secondary sm:text-sm"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {credentialLinkLabel(c.certificateUrl)}
            </a>
          )}
          {c.repoUrl && (
            <a
              href={c.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-secondary sm:text-sm"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {credentialLinkLabel(c.repoUrl)}
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}

export function CertificationsSection() {
  const reduced = useReducedMotion();
  const previewCerts = CERTIFICATIONS.filter((c) => c.certificateImage);
  const linkOnlyCerts = CERTIFICATIONS.filter((c) => !c.certificateImage);

  return (
    <DashboardSection id="certifications">
      <div>
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">Learning dashboard</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Certifications
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Progress and direction — not a trophy wall. Certificate previews appear only where an image is
            available.
          </p>
        </div>

        {linkOnlyCerts.length > 0 && (
          <div className="mt-8 grid items-start gap-3 sm:grid-cols-2">
            {linkOnlyCerts.map((c, i) => (
              <CertificationCard
                key={c.title + c.subtitle}
                c={c}
                i={i}
                reduced={Boolean(reduced)}
                compact
              />
            ))}
          </div>
        )}

        <div className={`grid items-start gap-4 sm:grid-cols-2 ${linkOnlyCerts.length > 0 ? "mt-4" : "mt-8"}`}>
          {previewCerts.map((c, i) => (
            <CertificationCard
              key={c.title + c.subtitle}
              c={c}
              i={linkOnlyCerts.length + i}
              reduced={Boolean(reduced)}
            />
          ))}
        </div>
      </div>
    </DashboardSection>
  );
}
