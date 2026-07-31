import type { ReactNode } from "react";
import type { SectionId } from "../../data/site";
import { INTELLIGENCE_PANELS } from "../../data/intelligencePanels";
import type { IntelligencePanelMeta, RailBlock } from "../../data/intelligencePanels";
import { IntelligencePanel } from "./IntelligencePanel";
import { Section } from "./Section";
import { SectionRail } from "./SectionRail";

type Props = {
  id: SectionId;
  className?: string;
  children: ReactNode;
  /** Override default intelligence blocks (same shape as `INTELLIGENCE_PANELS[id].blocks`) */
  intelligence?: readonly RailBlock[];
  /** Hero uses a wider center column for diagram + copy split */
  variant?: "default" | "hero";
  showRail?: boolean;
  /** When false, the right intelligence column is omitted (e.g. home hero for a cleaner layout) */
  showIntelligence?: boolean;
};

export function DashboardSection({
  id,
  className = "",
  children,
  intelligence,
  variant = "default",
  showRail = true,
  showIntelligence = true,
}: Props) {
  const panelMeta: IntelligencePanelMeta = INTELLIGENCE_PANELS[id];

  const gridClass =
    variant === "hero"
      ? `dashboard-grid-hero grid gap-8 lg:gap-10${showIntelligence ? "" : " dashboard-grid-hero--no-intel"}`
      : `dashboard-grid grid gap-8 lg:gap-10${showIntelligence ? "" : " dashboard-grid--no-intel"}`;

  return (
    <Section
      id={id}
      className={`border-b border-border/40 py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <div className="dashboard-shell mx-auto w-full max-w-[min(100%,1680px)] px-4 sm:px-6 lg:px-8">
        <div className={gridClass}>
          {showRail && (
            <div className="dashboard-rail min-w-0">
              <SectionRail sectionId={id} />
            </div>
          )}

          <div className="dashboard-main min-w-0">{children}</div>

          {showIntelligence && (
            <div className="dashboard-intel min-w-0">
              <IntelligencePanel meta={panelMeta} blocks={intelligence} />
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
