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
    title: "Current Role",
    items: ["Software Engineer at Aon", "Enterprise Systems · C# / .NET / Azure"],
  },
  {
    title: "Carrier integrations",
    items: ["25+ insurance providers integrated", "Quote → proposal workflows"],
  },
  {
    title: "Current focus",
    items: ["Aon Enterprise Applications", "Azure DevOps · ServiceNow", "Distributed Microservices"],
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
        items: ["ASP.NET Core", "C#", "React.js", "MySQL", "Redis", "Azure DevOps"],
      },
    ],
  },
  projects: {
    id: "projects",
    eyebrow: "Product lens",
    title: "Featured project",
    subtitle: "Aon Enterprise Software Platform.",
    blocks: [
      {
        title: "Technology breakdown",
        items: ["C#", ".NET", "ASP.NET Core", "SQL Server", "Microsoft Azure", "Azure DevOps"],
      },
      {
        title: "Scope",
        items: ["Enterprise financial software", "RESTful microservices", "Azure DevOps CI/CD"],
      },
      {
        title: "Impact",
        items: ["99.9%+ operational SLA reliability", "ServiceNow release automation", "High availability"],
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
        items: ["Software Engineer at Aon", "4 years experience", "25+ enterprise integrations"],
      },
      {
        title: "Domain expertise",
        items: ["Enterprise Software", "Distributed Systems", "Full stack .NET"],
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
        items: ["C#", ".NET 8", "ASP.NET Core", "SQL Server", "Microsoft Azure"],
      },
      {
        title: "Architecture",
        items: ["Clean Architecture", "SOLID", "Microservices", "Design Patterns"],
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
        title: "Credentials",
        items: ["JPMC Forage", "CertX AI Tools"],
      },
      {
        title: "Completed",
        items: ["Generative AI · upGrad × Microsoft", "AWS Academy", "Anthropic Claude 101", "IIT Kanpur Ethical Hacking"],
      },
    ],
  },
  education: {
    id: "education",
    eyebrow: "Foundation",
    title: "Education",
    subtitle: "Computer science fundamentals.",
    blocks: [
      {
        title: "Degree",
        items: ["B.Tech · Computer Science & Engineering"],
      },
      {
        title: "Institution",
        items: ["ITS Engineering College", "Greater Noida · 2019 – 2023"],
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
        title: "Current work",
        items: ["Software Engineer at Aon", "C# · .NET · Azure · Microservices"],
      },
      {
        title: "Career motion",
        items: ["Product engineering roles", "FAANG Senior SDE preparation"],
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
        items: ["Open to .NET full stack roles", "Remote-friendly (IST)"],
      },
      {
        title: "Response time",
        items: ["Typically within 24–48h on weekdays"],
      },
      {
        title: "Preferred roles",
        items: ["Software engineer", "Full stack .NET", "Integration engineer"],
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
  education: { index: "07", kicker: "Foundation", label: "Education" },
  now: { index: "08", kicker: "Motion", label: "Now" },
  contact: { index: "09", kicker: "Hiring", label: "Contact" },
};
