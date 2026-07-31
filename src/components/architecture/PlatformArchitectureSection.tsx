import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  Building2,
  ClipboardList,
  Database,
  FileText,
  Globe,
  Link2,
  Monitor,
  Server,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import { DashboardSection } from "../layout/DashboardSection";

const TECH_BADGES = [
  "ASP.NET Core",
  "C#",
  "React.js",
  "MySQL",
  "Redis",
  "REST APIs",
  "Design Patterns",
] as const;

const CARRIERS = [
  { key: "hdfc", name: "HDFC Ergo", monogram: "HE", tint: "rgba(14, 165, 233, 0.18)" },
  { key: "bajaj", name: "Bajaj Allianz", monogram: "BA", tint: "rgba(251, 146, 60, 0.16)" },
  { key: "sbi", name: "SBI General", monogram: "SB", tint: "rgba(34, 197, 94, 0.14)" },
  { key: "shriram", name: "Shriram General", monogram: "SG", tint: "rgba(168, 85, 247, 0.14)" },
  { key: "icici", name: "ICICI Lombard", monogram: "IL", tint: "rgba(59, 130, 246, 0.16)" },
  { key: "other", name: "Other Insurers", monogram: "+", tint: "rgba(148, 163, 184, 0.12)" },
] as const;

type LayerKey = "react" | "api" | "business" | "carrier" | "quote" | "proposal" | "policy";
type RedisAspectKey = "quote" | "master";
type MysqlAspectKey = "policies" | "proposals" | "quotes" | "customer";
type DomainId = "quote" | "proposal" | "policy" | "carrier";

type DomainCardConfig = {
  id: DomainId;
  title: string;
  icon: LucideIcon;
  summary: string;
  highlightLayers: readonly LayerKey[];
  redisAspects: readonly RedisAspectKey[];
  mysqlAspects: readonly MysqlAspectKey[];
};

const DOMAIN_CARDS: readonly DomainCardConfig[] = [
  {
    id: "quote",
    title: "Quote Service",
    icon: FileText,
    summary: "Quote generation and premium calculation paths.",
    highlightLayers: ["react", "api", "business", "carrier", "quote"],
    redisAspects: ["quote"],
    mysqlAspects: ["quotes"],
  },
  {
    id: "proposal",
    title: "Proposal Service",
    icon: ClipboardList,
    summary: "Proposal creation and validation before issuance.",
    highlightLayers: ["quote", "proposal"],
    redisAspects: ["master"],
    mysqlAspects: ["proposals"],
  },
  {
    id: "policy",
    title: "Policy Issuance",
    icon: Shield,
    summary: "Policy document generation and persistence.",
    highlightLayers: ["proposal", "policy"],
    redisAspects: [],
    mysqlAspects: ["policies"],
  },
  {
    id: "carrier",
    title: "Carrier Integrations",
    icon: Link2,
    summary: "Adapter-style connectivity to insurer systems over REST.",
    highlightLayers: ["carrier", "business"],
    redisAspects: ["quote", "master"],
    mysqlAspects: [],
  },
];

const REDIS_USES: readonly { key: RedisAspectKey | "perf"; label: string }[] = [
  { key: "quote", label: "Quote caching" },
  { key: "master", label: "Master data caching" },
  { key: "perf", label: "Performance optimization" },
];

const MYSQL_USES: readonly { key: MysqlAspectKey; label: string }[] = [
  { key: "policies", label: "Policies" },
  { key: "proposals", label: "Proposals" },
  { key: "quotes", label: "Quotes" },
  { key: "customer", label: "Customer data" },
];

function FlowSegment({
  reduced,
  delay,
  active,
}: {
  reduced: boolean | null;
  delay: number;
  active: boolean;
}) {
  return (
    <div className="relative flex h-10 shrink-0 justify-center">
      <div
        className={`h-full w-px transition-colors duration-300 ${
          active ? "bg-gradient-to-b from-primary/70 via-primary to-primary/50" : "bg-border"
        }`}
      />
      {!reduced && active && (
        <motion.span
          className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_14px_rgba(14,165,233,0.75)]"
          animate={{ y: [0, 32, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay }}
        />
      )}
    </div>
  );
}

function LayerCard({
  children,
  icon: Icon,
  title,
  subtitle,
  dim,
  pulse,
}: {
  children?: ReactNode;
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  dim?: boolean;
  pulse?: boolean;
}) {
  return (
    <motion.div
      layout
      className={`technical-node relative flex items-center gap-3 rounded-lg border px-3 py-2.5 shadow-sm transition-colors duration-300 sm:px-4 sm:py-3 ${
        dim
          ? "border-border/70 opacity-[0.42]"
          : pulse
            ? "border-primary/45 shadow-[0_0_20px_rgba(14,165,233,0.12)] ring-1 ring-primary/25"
            : "border-border/80"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
            dim ? "bg-white/[0.03] text-muted" : "bg-primary/12 text-primary"
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[12px] font-semibold leading-tight text-foreground sm:text-[13px]">
            {title}
          </p>
          {subtitle && (
            <p className="mt-0.5 text-[10px] leading-snug text-muted sm:text-[11px]">{subtitle}</p>
          )}
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export function PlatformArchitectureSection() {
  const reduced = useReducedMotion();
  const [activeDomain, setActiveDomain] = useState<DomainId>("quote");

  const active = useMemo(
    () => DOMAIN_CARDS.find((d) => d.id === activeDomain) ?? DOMAIN_CARDS[0],
    [activeDomain],
  );

  const layerLit = (key: LayerKey) => active.highlightLayers.includes(key);

  const redisAspectLit = (key: RedisAspectKey) => active.redisAspects.includes(key);

  const redisRowLit = (key: RedisAspectKey | "perf") => {
    if (key === "perf") return active.redisAspects.length > 0;
    return redisAspectLit(key);
  };

  const mysqlLit = (key: MysqlAspectKey) => active.mysqlAspects.includes(key);

  const pathActive =
    layerLit("react") ||
    layerLit("api") ||
    layerLit("business") ||
    layerLit("carrier") ||
    layerLit("quote") ||
    layerLit("proposal") ||
    layerLit("policy");

  return (
    <DashboardSection id="architecture" className="py-24 sm:py-28">
      <div className="w-full">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">
            Insurance platform
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            System design board — quote to policy
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Layered request path for motor, health, travel, life, and two-wheeler: authenticated channels,
            React SPA, ASP.NET Core APIs, domain services, insurer adapters, quote and proposal engines,
            issuance, and MySQL as the system of record — with Redis on hot paths. Docker and Azure DevOps
            are engineering tooling (containers, CI/CD), not core runtime dependencies in this view.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start lg:gap-10">
          {/* Main architecture canvas */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="technical-panel relative overflow-hidden rounded-2xl p-5 shadow-[var(--shadow-panel)] ring-1 ring-primary/[0.08] sm:p-7"
          >
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(14,165,233,0.03)_50%,transparent_100%)]" />
            <div className="pointer-events-none absolute left-0 top-0 h-40 w-full bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(14,165,233,0.12),transparent_60%)]" />

            <div className="relative flex flex-col items-center">
              <p className="mb-4 w-full font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Live request trace
              </p>

              <LayerCard
                icon={Users}
                title="Customer / Agent Portal"
                subtitle="Authenticated channels for quote and issuance workflows"
                dim={!layerLit("react")}
                pulse={layerLit("react")}
              />
              <FlowSegment reduced={reduced} delay={0} active={pathActive} />

              <LayerCard
                icon={Monitor}
                title="React.js Frontend"
                subtitle="SPA — forms, validations, and API orchestration from the browser"
                dim={!layerLit("react")}
                pulse={layerLit("react")}
              />
              <FlowSegment reduced={reduced} delay={0.15} active={pathActive} />

              <LayerCard
                icon={Server}
                title="ASP.NET Core APIs"
                subtitle="REST endpoints, auth, and orchestration into domain services"
                dim={!layerLit("api")}
                pulse={layerLit("api")}
              />
              <FlowSegment reduced={reduced} delay={0.3} active={pathActive} />

              <LayerCard
                icon={Building2}
                title="Insurance Business Layer"
                subtitle="Product rules, eligibility, and domain logic shared across lines of business"
                dim={!layerLit("business")}
                pulse={layerLit("business")}
              />
              <FlowSegment reduced={reduced} delay={0.45} active={pathActive} />

              <motion.div
                layout
                className={`w-full max-w-lg rounded-xl border p-3 transition-colors duration-300 sm:p-4 technical-node ${
                  layerLit("carrier")
                    ? "border-primary/40 ring-1 ring-primary/25"
                    : "border-border/80"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-primary" aria-hidden />
                  <p className="font-mono text-[12px] font-semibold text-foreground sm:text-[13px]">
                    Carrier Integration Layer
                  </p>
                </div>
                <p className="mt-1 pl-6 text-[10px] text-muted sm:text-[11px]">
                  REST adapters — request/response normalization per insurer
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {CARRIERS.map((c, i) => (
                    <motion.div
                      key={c.key}
                      initial={reduced ? false : { opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.04 * i }}
                      className="technical-node flex items-center gap-2 rounded-lg border border-border/80 px-2 py-2"
                      title={c.name}
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/[0.06] font-mono text-[10px] font-bold text-foreground"
                        style={{ background: c.tint }}
                      >
                        {c.monogram}
                      </span>
                      <span className="truncate font-mono text-[10px] leading-tight text-muted sm:text-[11px]">
                        {c.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <FlowSegment reduced={reduced} delay={0.6} active={pathActive} />

              <LayerCard
                icon={Zap}
                title="Quote Engine"
                subtitle="Rating inputs and insurer-specific quote payloads"
                dim={!layerLit("quote")}
                pulse={layerLit("quote")}
              >
                <div className="mt-2 flex flex-wrap gap-1">
                  <span className="rounded border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[9px] text-primary">
                    Quote Generation
                  </span>
                  <span className="rounded border border-border bg-bg/60 px-1.5 py-0.5 font-mono text-[9px] text-muted">
                    Premium Calculation
                  </span>
                </div>
              </LayerCard>
              <FlowSegment reduced={reduced} delay={0.75} active={pathActive} />

              <LayerCard
                icon={ClipboardList}
                title="Proposal Engine"
                subtitle="Structured proposal before bind and issuance"
                dim={!layerLit("proposal")}
                pulse={layerLit("proposal")}
              >
                <div className="mt-2 flex flex-wrap gap-1">
                  <span className="rounded border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[9px] text-primary">
                    Proposal Creation
                  </span>
                </div>
              </LayerCard>
              <FlowSegment reduced={reduced} delay={0.9} active={pathActive} />

              <LayerCard
                icon={Shield}
                title="Policy Issuance"
                subtitle="Policy number allocation and policy record commit"
                dim={!layerLit("policy")}
                pulse={layerLit("policy")}
              >
                <div className="mt-2 flex flex-wrap gap-1">
                  <span className="rounded border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[9px] text-primary">
                    Policy Issuance
                  </span>
                </div>
              </LayerCard>
              <FlowSegment reduced={reduced} delay={1.05} active={pathActive} />

              <LayerCard
                icon={Database}
                title="MySQL Database"
                subtitle="System of record for transactional insurance data"
                dim={!MYSQL_USES.some((u) => mysqlLit(u.key))}
                pulse={MYSQL_USES.some((u) => mysqlLit(u.key))}
              />
            </div>
          </motion.div>

          {/* Supporting components — Datadog / Azure panel style */}
          <div className="flex flex-col gap-4">
            <motion.div
              initial={reduced ? false : { opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="technical-panel rounded-xl p-4 shadow-[var(--shadow-console)] ring-1 ring-white/[0.06]"
            >
              <div className="flex items-center gap-2 border-b border-border/80 pb-3">
                <Boxes className="h-4 w-4 text-primary" aria-hidden />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                  Redis cache
                </p>
              </div>
              <ul className="mt-3 space-y-2">
                {REDIS_USES.map((u) => {
                  const on = redisRowLit(u.key);
                  return (
                    <li
                      key={u.key}
                      className={`flex items-center gap-2 rounded-md border px-2 py-1.5 font-mono text-[11px] transition-colors ${
                        on
                          ? "border-primary/35 bg-primary/10 text-foreground"
                          : "border-transparent text-muted"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${on ? "bg-primary shadow-[0_0_8px_#0ea5e9]" : "bg-border"}`} />
                      {u.label}
                    </li>
                  );
                })}
              </ul>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="technical-panel rounded-xl p-4 shadow-[var(--shadow-console)] ring-1 ring-white/[0.06]"
            >
              <div className="flex items-center gap-2 border-b border-border/80 pb-3">
                <Database className="h-4 w-4 text-primary" aria-hidden />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                  MySQL
                </p>
              </div>
              <ul className="mt-3 space-y-2">
                {MYSQL_USES.map((u) => {
                  const on = mysqlLit(u.key);
                  return (
                    <li
                      key={u.key}
                      className={`flex items-center gap-2 rounded-md border px-2 py-1.5 font-mono text-[11px] transition-colors ${
                        on
                          ? "border-primary/35 bg-primary/10 text-foreground"
                          : "border-transparent text-muted"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${on ? "bg-primary shadow-[0_0_8px_#0ea5e9]" : "bg-border"}`} />
                      {u.label}
                    </li>
                  );
                })}
              </ul>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="technical-panel rounded-xl p-4 shadow-[var(--shadow-console)] ring-1 ring-white/[0.06]"
            >
              <div className="flex items-center gap-2 border-b border-border/80 pb-3">
                <Boxes className="h-4 w-4 text-primary" aria-hidden />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                  Tooling & delivery
                </p>
              </div>
              <ul className="mt-3 space-y-2 font-mono text-[11px] text-muted">
                <li className="leading-snug">
                  <span className="text-foreground">REST APIs</span> — external contracts & internal facades
                </li>
                <li className="leading-snug">
                  <span className="text-foreground">Design patterns</span> — adapters, factories, strategy where they reduce risk
                </li>
                <li className="leading-snug">
                  <span className="text-foreground">Clean Architecture</span> — boundaries that keep domain logic testable
                </li>
                <li className="leading-snug">
                  <span className="text-foreground">Docker</span> — containers & reproducible local environments (not a runtime dependency in diagrams)
                </li>
                <li className="leading-snug">
                  <span className="text-foreground">Azure DevOps</span> — pipelines, releases, traceability (CI/CD, not application runtime)
                </li>
              </ul>
            </motion.div>

            <div className="technical-panel rounded-xl border border-dashed border-border/70 p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Stack</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {TECH_BADGES.map((t) => (
                  <span key={t} className="glass-badge rounded-md px-2 py-1 font-mono text-[10px] text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Domain focus cards */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-10"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Domain modules
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DOMAIN_CARDS.map((d) => {
              const Icon = d.icon;
              const on = activeDomain === d.id;
              return (
                <motion.button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveDomain(d.id)}
                  whileHover={reduced ? undefined : { y: -2 }}
                  className={`technical-node rounded-xl border p-3 text-left transition-colors ${
                    on
                      ? "border-primary/45 bg-primary/[0.1] ring-1 ring-primary/25 shadow-[0_0_20px_rgba(14,165,233,0.1)]"
                      : "border-border/80 hover:border-primary/35"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${on ? "text-primary" : "text-muted"}`} aria-hidden />
                  <p className="mt-2 font-mono text-[11px] font-semibold text-foreground">{d.title}</p>
                  <p className="mt-1 text-[10px] leading-relaxed text-muted">{d.summary}</p>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDomain}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="technical-node mt-5 rounded-lg border border-border/80 px-4 py-3 font-mono text-[11px] text-muted"
            >
              <span className="text-primary">{active.title}</span>
              {" — "}
              Highlighting request stages and data-plane touchpoints used in production for that slice
              of the workflow.
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 max-w-4xl border-l-2 border-primary/40 pl-4 text-sm leading-relaxed text-muted"
        >
          Built and maintained insurer integration workflows for Motor, Health, Travel, Life, and
          Two-Wheeler insurance products using ASP.NET Core, Redis, MySQL, and React.js.
        </motion.p>
      </div>
    </DashboardSection>
  );
}
