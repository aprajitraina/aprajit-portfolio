import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  PenLine,
  Phone,
} from "lucide-react";
import { useCallback, useState } from "react";
import { GitHubIcon, LinkedInIcon, LinktreeIcon, PinterestIcon } from "../icons/BrandIcons";
import { ResumeActions } from "../resume/ResumeActions";
import { CONTACT_TRUST_METRICS, SITE } from "../../data/site";
import { DashboardSection } from "../layout/DashboardSection";

const SUBHEADLINE =
  "Software Engineer at Aon with 4 years of experience architecting enterprise applications, distributed backend microservices, high-throughput REST APIs, and cloud solutions using C#, .NET 8 / ASP.NET Core, SQL Server, and Microsoft Azure.";

const terminalContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.055, delayChildren: 0.12 },
  },
};

const terminalLine = {
  hidden: { opacity: 0, x: -6 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function TrustMetric({
  label,
  end,
  suffix,
  reduced,
}: {
  label: string;
  end: number;
  suffix: string;
  reduced: boolean | null;
}) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="glass-metric rounded-xl px-4 py-3 sm:px-5 sm:py-4"
    >
      <p className="font-display text-xl font-semibold tabular-nums text-foreground sm:text-2xl">
        {end}
        {suffix}
      </p>
      <p className="mt-1 text-[11px] font-medium leading-snug text-muted sm:text-xs">{label}</p>
    </motion.div>
  );
}

function AvailabilityBadge({ reduced }: { reduced: boolean | null }) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-flex items-center gap-2 rounded-full border border-success/35 bg-success/[0.08] px-3 py-1.5 font-mono text-[11px] font-medium text-success shadow-[0_0_20px_rgba(34,197,94,0.12)] backdrop-blur-sm sm:text-xs"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        {!reduced && (
          <motion.span
            className="absolute inline-flex h-full w-full rounded-full bg-success/50"
            animate={{ scale: [1, 2.2], opacity: [0.45, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <motion.span
          className="relative block h-2 w-2 rounded-full bg-success shadow-[0_0_10px_rgba(34,197,94,0.7)]"
          animate={reduced ? undefined : { opacity: [1, 0.75, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />
      </span>
      Open to Opportunities
    </motion.div>
  );
}

function TerminalBlock({ reduced }: { reduced: boolean | null }) {
  return (
    <motion.div
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, margin: "-12% 0px" }}
      variants={reduced ? undefined : terminalContainer}
      className="relative overflow-hidden rounded-2xl shadow-[var(--shadow-console)] technical-panel"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(14,165,233,0.05),transparent_45%)]" />
      <div className="relative border-b border-border/80 px-4 py-2.5 sm:px-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">production.profile</p>
        <p className="mt-0.5 font-mono text-[11px] text-foreground">bash — hiring view</p>
      </div>
      <div className="relative space-y-0 p-3 font-mono text-[12px] leading-relaxed sm:p-4 sm:text-[13px]">
        {reduced ? (
          <StaticTerminal />
        ) : (
          <>
            <motion.p variants={terminalLine} className="text-primary">
              <span className="text-success">$</span> whoami
            </motion.p>
            <motion.p variants={terminalLine} className="text-foreground">
              Software Engineer
            </motion.p>
            <motion.p variants={terminalLine} className="text-foreground">
              .NET Full Stack · InsurTech
            </motion.p>
            <motion.p variants={terminalLine} className="text-foreground">
              ASP.NET Core · React.js · Redis
            </motion.p>
            <motion.div variants={terminalLine} className="h-2.5" />
            <motion.p variants={terminalLine} className="text-primary">
              <span className="text-success">$</span> expertise
            </motion.p>
            <motion.p variants={terminalLine} className="text-muted">
              25+ insurance provider integrations
            </motion.p>
            <motion.p variants={terminalLine} className="text-muted">
              Legacy modernization · CRM
            </motion.p>
            <motion.p variants={terminalLine} className="text-muted">
              Redis · MySQL · System design
            </motion.p>
            <motion.p variants={terminalLine} className="text-muted">
              Insurance & enterprise platforms
            </motion.p>
            <motion.div variants={terminalLine} className="h-2.5" />
            <motion.p variants={terminalLine} className="text-primary">
              <span className="text-success">$</span> status
            </motion.p>
            <motion.p variants={terminalLine} className="text-foreground">
              Open to:
            </motion.p>
            <motion.p variants={terminalLine} className="text-muted">
              Senior software / .NET roles
            </motion.p>
            <motion.p variants={terminalLine} className="text-muted">
              Full stack engineering
            </motion.p>
            <motion.p variants={terminalLine} className="text-muted">
              Product Companies
            </motion.p>
            <motion.p variants={terminalLine} className="text-muted">
              GCC Opportunities
            </motion.p>
            <motion.p variants={terminalLine} className="text-muted">
              FinTech / InsurTech
            </motion.p>
            <motion.p
              variants={terminalLine}
              className="mt-2 flex items-center gap-1.5 text-muted"
              aria-hidden
            >
              <motion.span
                className="inline-block h-3.5 w-1.5 bg-primary"
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.p>
          </>
        )}
      </div>
    </motion.div>
  );
}

function StaticTerminal() {
  return (
    <>
      <p className="text-primary">
        <span className="text-success">$</span> whoami
      </p>
      <p className="text-foreground">Software Engineer</p>
      <p className="text-foreground">.NET Full Stack · InsurTech</p>
      <p className="text-foreground">ASP.NET Core · React.js · Redis</p>
      <div className="h-2.5" />
      <p className="text-primary">
        <span className="text-success">$</span> expertise
      </p>
      <p className="text-muted">25+ insurance provider integrations</p>
      <p className="text-muted">Legacy modernization · CRM</p>
      <p className="text-muted">Redis · MySQL · System design</p>
      <p className="text-muted">Insurance & enterprise platforms</p>
      <div className="h-2.5" />
      <p className="text-primary">
        <span className="text-success">$</span> status
      </p>
      <p className="text-foreground">Open to:</p>
      <p className="text-muted">Senior software / .NET roles</p>
      <p className="text-muted">Full stack engineering</p>
      <p className="text-muted">Product Companies</p>
      <p className="text-muted">GCC Opportunities</p>
      <p className="text-muted">FinTech / InsurTech</p>
    </>
  );
}

function EmailContactRow({
  email,
  copied,
  onCopy,
}: {
  email: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div className="group relative flex items-stretch gap-0 overflow-hidden rounded-xl glass-surface shadow-sm">
      <a
        href={`mailto:${email}`}
        className="flex min-w-0 flex-1 items-center gap-4 px-4 py-4 transition-colors sm:px-5"
      >
        <span className="glass-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-primary transition-colors duration-300 group-hover:text-sky-300">
          <Mail className="h-5 w-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1 text-left">
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Email</span>
          <span className="relative mt-1 inline-block max-w-full break-all font-mono text-sm text-foreground">
            {email}
            <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-primary via-sky-400 to-primary transition-all duration-300 ease-out group-hover:w-full" />
          </span>
        </span>
      </a>
      <div className="flex shrink-0 items-center border-l border-border/60 bg-bg/30 pr-3 pl-2">
        <button
          type="button"
          onClick={() => void onCopy()}
          className="btn-liquid-secondary flex h-10 w-10 items-center justify-center rounded-lg p-0 text-muted"
          aria-label={copied ? "Email copied" : "Copy email to clipboard"}
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Check className="h-4 w-4 text-success" />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Copy className="h-4 w-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}

export function ContactSection() {
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const email = SITE.social.email;

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }, [email]);

  const primaryMotion = reduced
    ? {}
    : { whileHover: { scale: 1.02, y: -1 }, whileTap: { scale: 0.98 } };
  const secondaryMotion = reduced ? {} : { whileHover: { scale: 1.01 }, whileTap: { scale: 0.99 } };

  return (
    <DashboardSection id="contact" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "100% 40px",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[min(520px,58vh)] bg-[radial-gradient(ellipse_72%_52%_at_50%_-8%,rgba(14,165,233,0.14),transparent_58%)]"
        aria-hidden
      />

      <div className="relative w-full">
        <div className="max-w-3xl">
          <AvailabilityBadge reduced={reduced} />

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.45, delay: 0.04 }}
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          >
            {CONTACT_TRUST_METRICS.map((m) => (
              <TrustMetric
                key={m.label}
                label={m.label}
                end={m.end}
                suffix={m.suffix}
                reduced={reduced}
              />
            ))}
          </motion.div>

          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
            className="mt-10 font-display text-[1.55rem] font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl sm:leading-tight"
          >
            Looking for a .NET Full Stack Engineer for InsurTech & Enterprise Integrations?
          </motion.h2>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-5 text-[15px] leading-relaxed text-muted sm:text-lg sm:leading-relaxed"
          >
            {SUBHEADLINE}
          </motion.p>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <motion.a
            href={SITE.opportunityMail}
            className="btn-liquid-primary inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            {...primaryMotion}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
            Discuss an Opportunity
          </motion.a>
          <motion.div className="inline-flex" {...secondaryMotion}>
            <ResumeActions />
          </motion.div>
        </motion.div>

        <div className="mt-12 grid gap-6 xl:grid-cols-2 xl:items-start xl:gap-8">
          <div className="space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Direct channel</p>
            <p className="text-xs leading-relaxed text-muted sm:text-sm">
              Prefer email for opportunities. Social profiles below are the only links on this site for
              GitHub, Substack, LinkedIn, and Pinterest.
            </p>
            <EmailContactRow email={email} copied={copied} onCopy={copyEmail} />
            <div className="overflow-hidden rounded-xl glass-surface shadow-sm">
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-4 px-4 py-4 transition-colors sm:px-5"
              >
                <span className="glass-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-primary transition-colors duration-300 group-hover:text-sky-300">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Phone</span>
                  <span className="relative mt-1 block text-sm font-medium text-foreground sm:text-[15px]">
                    {SITE.phone}
                  </span>
                </span>
              </a>
            </div>
            <div className="overflow-hidden rounded-xl glass-surface shadow-sm">
              <a
                href={SITE.portfolioUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center gap-4 px-4 py-4 transition-colors sm:px-5"
              >
                <span className="glass-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-primary transition-colors duration-300 group-hover:text-sky-300">
                  <Globe className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Portfolio
                  </span>
                  <span className="relative mt-1 block break-all text-sm font-medium text-foreground sm:text-[15px]">
                    {SITE.portfolioUrl.replace(/^https:\/\//, "")}
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-primary" aria-hidden />
              </a>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Profiles</p>
            <div className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-xl glass-surface shadow-sm">
                <a
                  href={SITE.social.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center gap-4 px-4 py-4 transition-colors sm:px-5"
                >
                  <span className="glass-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-primary transition-colors duration-300 group-hover:text-sky-300">
                    <GitHubIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      GitHub
                    </span>
                    <span className="relative mt-1 block text-sm font-medium text-foreground sm:text-[15px]">
                      Code, experiments, and full stack reference work
                      <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-primary via-sky-400 to-primary transition-all duration-300 ease-out group-hover:w-full" />
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-primary" aria-hidden />
                </a>
              </div>
              <div className="overflow-hidden rounded-xl glass-surface shadow-sm">
                <a
                  href={SITE.social.substack}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center gap-4 px-4 py-4 transition-colors sm:px-5"
                >
                  <span className="glass-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-primary transition-colors duration-300 group-hover:text-sky-300">
                    <PenLine className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Substack
                    </span>
                    <span className="relative mt-1 block text-sm font-medium text-foreground sm:text-[15px]">
                      Long-form notes on shipping and full stack engineering
                      <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-primary via-sky-400 to-primary transition-all duration-300 ease-out group-hover:w-full" />
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-primary" aria-hidden />
                </a>
              </div>
              <div className="overflow-hidden rounded-xl glass-surface shadow-sm">
                <a
                  href={SITE.social.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center gap-4 px-4 py-4 transition-colors sm:px-5"
                >
                  <span className="glass-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-primary transition-colors duration-300 group-hover:text-sky-300">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      LinkedIn
                    </span>
                    <span className="relative mt-1 block text-sm font-medium text-foreground sm:text-[15px]">
                      Roles, impact, and full stack delivery story
                      <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-primary via-sky-400 to-primary transition-all duration-300 ease-out group-hover:w-full" />
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-primary" aria-hidden />
                </a>
              </div>
              <div className="overflow-hidden rounded-xl glass-surface shadow-sm">
                <a
                  href={SITE.social.linktree}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center gap-4 px-4 py-4 transition-colors sm:px-5"
                >
                  <span className="glass-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-primary transition-colors duration-300 group-hover:text-sky-300">
                    <LinktreeIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Linktree
                    </span>
                    <span className="relative mt-1 block text-sm font-medium text-foreground sm:text-[15px]">
                      One place for all my professional profiles, social platforms, and important links
                      <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-primary via-sky-400 to-primary transition-all duration-300 ease-out group-hover:w-full" />
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-primary" aria-hidden />
                </a>
              </div>
              <div className="overflow-hidden rounded-xl glass-surface shadow-sm">
                <a
                  href={SITE.social.pinterest}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center gap-4 px-4 py-4 transition-colors sm:px-5"
                >
                  <span className="glass-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-primary transition-colors duration-300 group-hover:text-sky-300">
                    <PinterestIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Pinterest
                    </span>
                    <span className="relative mt-1 block text-sm font-medium text-foreground sm:text-[15px]">
                      Architecture, diagrams, and visual references
                      <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-primary via-sky-400 to-primary transition-all duration-300 ease-out group-hover:w-full" />
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-primary" aria-hidden />
                </a>
              </div>
            </div>
            <AnimatePresence>
              {copied && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="font-mono text-xs text-success"
                  role="status"
                >
                  Email copied to clipboard.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div>
            <TerminalBlock reduced={reduced} />
          </div>
        </div>
      </div>
    </DashboardSection>
  );
}
