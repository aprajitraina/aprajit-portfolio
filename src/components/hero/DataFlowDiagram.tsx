import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Circle } from "lucide-react";

const NODES = [
  { label: "React Frontend", tone: "sky" as const },
  { label: "ASP.NET Core API", tone: "primary" as const },
  { label: "Business Services", tone: "muted" as const },
  { label: "Repository Layer", tone: "muted" as const },
  { label: "MySQL Database", tone: "primary" as const },
  { label: "Redis Cache", tone: "sky" as const },
];

const toneClass: Record<(typeof NODES)[number]["tone"], string> = {
  primary: "border-primary/40 bg-primary/10 text-foreground",
  sky: "border-secondary/35 bg-secondary/10 text-foreground",
  muted: "border-border bg-raised text-foreground",
};

function Connector({ index, reduced }: { index: number; reduced: boolean | null }) {
  return (
    <div className="relative flex h-10 justify-center">
      <div className="absolute top-0 bottom-0 w-px bg-border" aria-hidden />
      <ArrowDown className="relative z-10 h-4 w-4 text-muted" aria-hidden />
      {!reduced && (
        <motion.div
          className="pointer-events-none absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-secondary shadow-[0_0_12px_rgba(56,189,248,0.55)]"
          animate={{ y: [0, 32, 0], opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.35,
          }}
        />
      )}
    </div>
  );
}

export function DataFlowDiagram() {
  const reduced = useReducedMotion();

  return (
    <div
      className="relative rounded-2xl border border-border bg-surface/80 p-5 ring-1 ring-border/50"
      aria-label="System architecture diagram"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Live topology
          </p>
          <p className="font-display text-sm font-semibold text-foreground">
            Request path
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-border bg-bg/60 px-2 py-1 font-mono text-[10px] text-success">
          <Circle className="h-2 w-2 fill-success" aria-hidden />
          Healthy
        </div>
      </div>

      <ol className="space-y-0">
        {NODES.map((node, i) => (
          <li key={node.label}>
            <div
              className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-medium ${toneClass[node.tone]}`}
            >
              <span>{node.label}</span>
              <span className="font-mono text-[10px] text-muted">L{i + 1}</span>
            </div>
            {i < NODES.length - 1 && <Connector index={i} reduced={reduced} />}
          </li>
        ))}
      </ol>

      {!reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.06, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          style={{
            background:
              "radial-gradient(600px 200px at 50% 0%, rgba(0,120,212,0.35), transparent 60%)",
          }}
        />
      )}
    </div>
  );
}
