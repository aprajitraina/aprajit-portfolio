import { motion, useReducedMotion } from "framer-motion";
import { Download, GitBranch, Mail, MessageSquare, Terminal, Users } from "lucide-react";
import { AnchorButton } from "../ui/Button";
import { SITE } from "../../data/site";
import { Section } from "../layout/Section";

export function ContactSection() {
  const reduced = useReducedMotion();

  const rows = [
    { k: "EMAIL", v: SITE.social.email, href: `mailto:${SITE.social.email}` },
    { k: "LINKEDIN", v: SITE.social.linkedin.replace("https://", ""), href: SITE.social.linkedin },
    { k: "GITHUB", v: SITE.social.github.replace("https://", ""), href: SITE.social.github },
  ];

  return (
    <Section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
              Contact
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Let&apos;s build something great
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              If you are hiring for backend-heavy .NET roles, architecture modernization, or
              integration-heavy platforms, this is the fastest path to a substantive conversation.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AnchorButton href={SITE.calendlyOrDiscussMail} className="gap-2 sm:min-w-[220px]">
                <MessageSquare className="h-4 w-4" aria-hidden />
                Schedule technical discussion
              </AnchorButton>
              <AnchorButton
                variant="secondary"
                href={SITE.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="gap-2"
              >
                <Users className="h-4 w-4" aria-hidden />
                View LinkedIn
              </AnchorButton>
              <AnchorButton variant="secondary" href={SITE.resumePath} download className="gap-2">
                <Download className="h-4 w-4" aria-hidden />
                Download resume
              </AnchorButton>
              <AnchorButton
                variant="secondary"
                href={`mailto:${SITE.social.email}`}
                className="gap-2"
              >
                <Mail className="h-4 w-4" aria-hidden />
                Email directly
              </AnchorButton>
            </div>
          </div>

          <motion.div
            className="lg:col-span-7"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-console shadow-[var(--shadow-console)]">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <Terminal className="h-4 w-4 text-secondary" aria-hidden />
                <span className="font-mono text-xs text-muted">contact.console — bash</span>
              </div>
              <div className="space-y-1 p-4 font-mono text-sm leading-relaxed sm:p-6 sm:text-[13px]">
                <p className="text-muted">
                  <span className="text-success">➜</span>{" "}
                  <span className="text-secondary">~</span> ./open_channels.sh
                </p>
                <p className="text-muted">Loading secure endpoints…</p>
                <p className="text-foreground">channels_ready=true</p>
                <div className="mt-6 space-y-3 border-t border-border pt-6">
                  {rows.map((row) => (
                    <div key={row.k} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                      <span className="text-xs text-secondary">{row.k}</span>
                      <a
                        href={row.href}
                        className="break-all text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                        target={row.k !== "EMAIL" ? "_blank" : undefined}
                        rel={row.k !== "EMAIL" ? "noreferrer" : undefined}
                      >
                        {row.v}
                      </a>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
                  <a
                    href={SITE.social.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-3 py-2 text-xs text-foreground transition-colors hover:border-primary/40"
                  >
                    <GitBranch className="h-4 w-4" aria-hidden />
                    GitHub profile
                  </a>
                  <a
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-3 py-2 text-xs text-foreground transition-colors hover:border-primary/40"
                  >
                    <Users className="h-4 w-4" aria-hidden />
                    LinkedIn profile
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
