import { motion, useReducedMotion } from "framer-motion";
import type { IntelligencePanelMeta, RailItem } from "../../data/intelligencePanels";

function StatusDot({ status }: { status?: "success" | "primary" | "muted" }) {
  if (!status) return null;
  const colors = {
    success: "bg-success shadow-[0_0_8px_rgba(34,197,94,0.6)]",
    primary: "bg-primary shadow-[0_0_8px_rgba(14,165,233,0.55)]",
    muted: "bg-muted",
  };
  return <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${colors[status]}`} aria-hidden />;
}

function normalizeItem(item: RailItem): {
  label: string;
  value?: string;
  hint?: string;
  href?: string;
  status?: "success" | "primary" | "muted";
} {
  if (typeof item === "string") return { label: item };
  return item;
}

function BlockList({ blocks }: { blocks: IntelligencePanelMeta["blocks"] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, bi) => (
        <motion.div
          key={block.title}
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: bi * 0.04 }}
          className="glass-surface rounded-lg p-3"
        >
          <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/90">
            {block.title}
          </h3>
          <ul className="mt-2.5 space-y-2">
            {block.items.map((raw) => {
              const item = normalizeItem(raw);
              const inner = (
                <span className="flex min-w-0 items-start gap-2">
                  <StatusDot status={item.status} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium leading-snug text-foreground">
                      {item.label}
                    </span>
                    {(item.hint || item.value) && (
                      <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        {item.value && (
                          <span className="font-mono text-[10px] font-semibold text-primary">
                            {item.value}
                          </span>
                        )}
                        {item.hint && (
                          <span className="text-[10px] leading-snug text-muted">{item.hint}</span>
                        )}
                      </span>
                    )}
                  </span>
                </span>
              );

              return (
                <li key={`${block.title}-${item.label}`}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="block rounded-md px-1 py-0.5 transition-colors hover:bg-primary/5 hover:text-primary"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="px-1 py-0.5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}

function PanelHeader({ meta }: { meta: IntelligencePanelMeta }) {
  return (
    <div className="relative shrink-0 border-b border-border/50 pb-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">{meta.eyebrow}</p>
      <p className="mt-1 font-display text-sm font-semibold text-foreground">{meta.title}</p>
      <p className="mt-0.5 text-[11px] leading-snug text-muted">{meta.subtitle}</p>
    </div>
  );
}

export function IntelligencePanel({
  meta,
  blocks,
}: {
  meta: IntelligencePanelMeta;
  /** When overriding default blocks from `meta` */
  blocks?: IntelligencePanelMeta["blocks"];
}) {
  const reduced = useReducedMotion();
  const effectiveBlocks = blocks ?? meta.blocks;

  const body = (
    <>
      <PanelHeader meta={meta} />
      <div tabIndex={0} className="relative mt-4 min-h-0 flex-1 overflow-y-auto focus-visible:ring-2 focus-visible:ring-primary">
        <BlockList blocks={effectiveBlocks} />
      </div>
    </>
  );

  return (
    <>
      <details className="intelligence-panel-details group mb-6 overflow-hidden rounded-xl xl:mb-0 xl:hidden">
        <summary className="glass-card cursor-pointer list-none px-4 py-3 font-mono text-[11px] text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
          <span className="flex items-center justify-between gap-2">
            <span>
              <span className="text-primary">{meta.eyebrow}</span>
              <span className="mx-2 text-border">/</span>
              <span>Context rail</span>
            </span>
            <span className="text-muted transition-transform duration-200 group-open:rotate-90">›</span>
          </span>
        </summary>
        <div className="border-t border-border/40 bg-bg/20 px-4 py-4">{body}</div>
      </details>

      <motion.aside
        initial={reduced ? false : { opacity: 0, x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="intelligence-panel glass-card sticky top-28 hidden max-h-[calc(100vh-7.5rem)] flex-col overflow-hidden p-4 sm:p-5 xl:flex"
        aria-label={`${meta.title} panel`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(14,165,233,0.06),transparent_45%)]" />
        <div className="relative flex min-h-0 flex-1 flex-col">{body}</div>
      </motion.aside>
    </>
  );
}
