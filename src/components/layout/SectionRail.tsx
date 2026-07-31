import { NAV_SECTIONS } from "../../data/site";
import type { SectionId } from "../../data/site";
import { SECTION_RAILS } from "../../data/intelligencePanels";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function SectionRail({ sectionId }: { sectionId: SectionId }) {
  const rail = SECTION_RAILS[sectionId];

  return (
    <aside
      className="section-rail sticky top-28 hidden h-fit flex-col gap-6 xl:flex"
      aria-label="Section navigation"
    >
      <div className="glass-surface rounded-xl p-4">
        <p className="font-mono text-2xl font-semibold tabular-nums text-primary/40">{rail.index}</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{rail.kicker}</p>
        <p className="mt-2 font-display text-sm font-semibold text-foreground">{rail.label}</p>
      </div>

      <nav className="glass-surface rounded-xl p-3">
        <p className="px-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">Sections</p>
        <ul className="mt-2 space-y-0.5">
          {NAV_SECTIONS.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => scrollTo(s.id)}
                className={`w-full rounded-lg px-2 py-1.5 text-left font-mono text-[11px] transition-colors ${
                  s.id === sectionId
                    ? "bg-primary/10 text-primary"
                    : "text-muted hover:bg-white/[0.04] hover:text-foreground"
                }`}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
