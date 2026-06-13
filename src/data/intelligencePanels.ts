import type { SectionId } from "./site";

/** One line in a rail block — plain string or structured row */
export type RailItem =
  | string
  | {
      readonly label: string;
      readonly value?: string;
      readonly hint?: string;
      readonly href?: string;
      readonly status?: "success" | "primary" | "muted";
    };

export type RailBlock = {
  readonly title: string;
  readonly items: readonly RailItem[];
};

export type IntelligencePanelMeta = {
  readonly id: SectionId;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly blocks: readonly RailBlock[];
};

/** Former home “Ops context” rail — merged into Contact for a cleaner hero */
export const HOME_OPS_CONTEXT_BLOCKS: readonly RailBlock[] = [
  {
    title: "Open to opportunities",
    items: ["Senior .NET · InsurTech · APIs & services", "Product orgs · GCC · FinTech"],
  },
  {
    title: "Carrier integrations",
    items: ["25+ insurer logos in production flows", "Quote → proposal → policy"],
  },
  {
    title: "Current focus",
    items: ["BuildSaathi", "Azure", "System design"],
  },
] as const;

export const INTELLIGENCE_PANELS: Record<SectionId, IntelligencePanelMeta> = {
  home: {
    id: "home",
    eyebrow: "Ops context",
    title: "Status & focus",
    subtitle: "What recruiters scan first.",
    blocks: [] as readonly RailBlock[],
  },
  architecture: {
    id: "architecture",
    eyebrow: "System board",
    title: "Supported surface",
    subtitle: "Products and stack at a glance.",
    blocks: [
      {
        title: "Supported products",
        items: ["Motor", "Health", "Travel", "Life", "Two wheeler"],
      },
      {
        title: "Technologies",
        items: ["ASP.NET Core", "C#", "React.js", "MySQL", "Redis"],
      },
    ],
  },
  projects: {
    id: "projects",
    eyebrow: "Product lens",
    title: "Featured project",
    subtitle: "LifeOS — personal operating system.",
    blocks: [
      {
        title: "Technology breakdown",
        items: ["ASP.NET Core", "React", "MySQL", "Redis", "Azure", "OpenAI"],
      },
      {
        title: "Product shape",
        items: ["10+ planned hubs", "AI orchestration", "Unified dashboard"],
      },
      {
        title: "Architecture snapshot",
        items: ["Multi-service domains", "Clean architecture", "Cloud-native path"],
      },
    ],
  },
  experience: {
    id: "experience",
    eyebrow: "Career",
    title: "Career stats",
    subtitle: "Quantified delivery.",
    blocks: [
      {
        title: "Impact",
        items: ["3+ years", "350+ enhancements", "10+ integrations"],
      },
      {
        title: "Domain expertise",
        items: ["InsurTech", "Server-side systems", "Integration-heavy systems"],
      },
    ],
  },
  skills: {
    id: "skills",
    eyebrow: "Capability",
    title: "Strongest skills",
    subtitle: "Where depth compounds.",
    blocks: [
      {
        title: "Core",
        items: ["ASP.NET Core", "REST APIs", "Redis", "MySQL", "Insurance domain"],
      },
      {
        title: "Learning roadmap",
        items: ["Azure", "System design", "AI engineering"],
      },
    ],
  },
  certifications: {
    id: "certifications",
    eyebrow: "Growth",
    title: "Learning journey",
    subtitle: "Structured progression.",
    blocks: [
      {
        title: "Completed",
        items: ["AWS Academy", "JPMC Forage", "AI Tools Workshop"],
      },
      {
        title: "Current learning",
        items: ["Anthropic", "Generative AI"],
      },
      {
        title: "Future targets",
        items: ["Azure AZ-900", "Azure Developer", "System design"],
      },
    ],
  },
  now: {
    id: "now",
    eyebrow: "Beyond the code",
    title: "Now",
    subtitle: "What I am actively doing.",
    blocks: [
      {
        title: "Priorities",
        items: ["BuildSaathi", "Azure depth", "Distributed systems reading"],
      },
      {
        title: "Career motion",
        items: ["Senior software positioning", "AI-assisted shipping"],
      },
    ],
  },
  contact: {
    id: "contact",
    eyebrow: "Hiring",
    title: "Availability",
    subtitle: "How to engage — plus quick scan context (moved from Home).",
    blocks: [
      ...HOME_OPS_CONTEXT_BLOCKS,
      {
        title: "Availability status",
        items: ["Open to senior software / .NET roles", "Remote-friendly (IST)"],
      },
      {
        title: "Response time",
        items: ["Typically within 24–48h on weekdays"],
      },
      {
        title: "Preferred roles",
        items: ["Software engineer", "Integration engineer", "Platform / APIs"],
      },
    ],
  },
};

/** Left section rail — index + kicker for scan hierarchy */
export const SECTION_RAILS: Record<
  SectionId,
  { readonly index: string; readonly kicker: string; readonly label: string }
> = {
  home: { index: "01", kicker: "Launch", label: "Home" },
  architecture: { index: "02", kicker: "Systems", label: "Architecture" },
  projects: { index: "03", kicker: "Ship log", label: "Projects" },
  experience: { index: "04", kicker: "Timeline", label: "Experience" },
  skills: { index: "05", kicker: "Stack", label: "Skills" },
  certifications: { index: "06", kicker: "Growth", label: "Certifications" },
  now: { index: "07", kicker: "Motion", label: "Now" },
  contact: { index: "08", kicker: "Hiring", label: "Contact" },
};
