export const SITE = {
  name: "Aprajit Shandilya",
  /** Monospace handle — optional; not used in primary nav brand lockup */
  handle: "APRAJIT_SHANDILYA",
  /** Navbar + hero — primary professional label */
  brandTagline: "Software Engineer",
  role: "InsurTech platforms, carrier integrations & distributed ASP.NET Core systems",
  location: "Noida, India",
  experienceYears: "3+",
  headline: "Engineering Insurance Platforms That Power Enterprise Scale",
  summary:
    "Software Engineer with 3+ years building insurer integrations, policy issuance systems, and distributed software services using ASP.NET Core, React, Redis, MySQL, Docker, and Azure DevOps.",
  stats: [
    { label: "Years experience", value: "3+" },
    { label: "Insurance carriers", value: "10+" },
    { label: "Production enhancements", value: "350+" },
    { label: "API latency reduction", value: "30%" },
  ],
  social: {
    email: "aprajitraina@gmail.com",
    linkedin: "https://www.linkedin.com/in/aprajit18",
    github: "https://github.com/aprajitraina",
    pinterest: "https://in.pinterest.com/aprajitr/tech/",
    substack: "https://substack.com/@aprajitraina",
  },
  resumePath: "/Aprajit_Shandilya_Resume_Dotnet.pdf",
  /** Primary hiring CTA — recruiter-focused subject line */
  opportunityMail:
    "mailto:aprajitraina@gmail.com?subject=Opportunity%20%E2%80%94%20Software%20Developer%20%2F%20Full%20Stack%20%28Aprajit%20Shandilya%29",
  /** Hero column — professional headshot (replaces logo + tagline lockup) */
  heroPortraitSrc: "/profile/aprajit.png",
} as const;

/** Full-fidelity raster for OG / sharing only — UI uses inline SVG (`BrandMark*`) */
export const BRAND_IDENTITY_PNG = "/brand/identity.png" as const;
/** Legacy path — kept if external links reference it */
export const BRAND_LOGO = BRAND_IDENTITY_PNG;

/** Contact section — trust row (numeric portion animates on scroll) */
export const CONTACT_TRUST_METRICS = [
  { label: "Years Experience", end: 3, suffix: "+" },
  { label: "Insurance Integrations", end: 10, suffix: "+" },
  { label: "Production Enhancements", end: 350, suffix: "+" },
  { label: "API Latency Improvement", end: 30, suffix: "%" },
] as const;

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "architecture", label: "Architecture" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "now", label: "Now" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof NAV_SECTIONS)[number]["id"];

/** Production work at Ebix / professional capacity — compact cards + modal detail */
export type ProfessionalProject = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly techStack: readonly string[];
  /** Short label for badge (e.g. "Layered APIs") */
  readonly architectureBadge: string;
  readonly detail: {
    readonly overview: string;
    readonly architecture: string;
    readonly impact: readonly string[];
  };
};

export const PROFESSIONAL_PROJECTS: readonly ProfessionalProject[] = [
  {
    id: "insurance-integrations",
    name: "Insurance Platform Integrations",
    description:
      "Integrated multiple insurance carriers and built quote, proposal, and policy issuance workflows.",
    techStack: ["ASP.NET Core", "MySQL", "Redis", "REST APIs"],
    architectureBadge: "Adapter layer · REST",
    detail: {
      overview:
        "Owned insurer-facing integration paths across motor, health, travel, and related lines—normalizing outbound calls, validation, and error handling so product teams could ship new carriers without reinventing the wheel each time.",
      architecture:
        "ASP.NET Core services behind a stable internal façade: adapter modules per carrier, shared validation and logging pipelines, Redis-backed hot paths, and MySQL as the system of record for quotes and bind-ready payloads.",
      impact: [
        "Faster carrier onboarding through reusable integration building blocks.",
        "Clearer operational signals when outbound calls fail or degrade.",
        "Less bespoke glue code per insurer—more consistent engineering velocity.",
      ],
    },
  },
  {
    id: "policy-issuance",
    name: "Policy Issuance System",
    description: "Automated proposal generation and policy issuance across multiple insurance products.",
    techStack: ["ASP.NET Core", "MySQL", "Redis", "REST APIs"],
    architectureBadge: "Workflow engine · OLTP",
    detail: {
      overview:
        "Built and extended issuance pipelines that turn approved proposals into production policies—coordinating numbering, documents, payments context, and persistence with the rest of the policy admin stack.",
      architecture:
        "Transactional services in ASP.NET Core orchestrating issuance steps, Redis for short-lived session and cache acceleration, and MySQL for durable policy and proposal records with clear audit boundaries.",
      impact: [
        "More reliable issuance with fewer manual interventions on high-volume products.",
        "Tighter coupling between proposal state and policy records for downstream servicing.",
        "Performance headroom through caching and disciplined query paths.",
      ],
    },
  },
  {
    id: "crm-platform",
    name: "CRM Platform",
    description: "Agent management, lead tracking, and operational workflows.",
    techStack: ["ASP.NET Core", "React", "MySQL", "REST APIs"],
    architectureBadge: "Modular services",
    detail: {
      overview:
        "Contributed to CRM capabilities used by agents and operations—lead lifecycle, follow-ups, and workflow hooks that sit next to core insurance transactions.",
      architecture:
        "API-first .NET services with a React surface for operational users; shared auth and domain contracts with adjacent insurance systems to avoid duplicate sources of truth.",
      impact: [
        "Smoother agent workflows with less context switching between tools.",
        "Incremental features shipped with clearer service boundaries.",
        "Better alignment between UI state and server-side business rules.",
      ],
    },
  },
  {
    id: "legacy-modernization",
    name: "Legacy Modernization",
    description: "Migrated PHP applications to ASP.NET Core with improved maintainability and performance.",
    techStack: ["ASP.NET Core", "MySQL", "REST APIs", "React"],
    architectureBadge: "Strangler migration",
    detail: {
      overview:
        "Participated in moving legacy PHP modules into .NET—reducing risk by strangler-style cutovers and tightening layering so new business rules did not leak across the stack.",
      architecture:
        "ASP.NET Core APIs replacing PHP endpoints over time, relational data migrated or synchronized incrementally, and a modern React shell where the UX needed to scale beyond server-rendered pages.",
      impact: [
        "Lower change risk through parallel-running paths during migration.",
        "Improved maintainability with DI, typed APIs, and testable services.",
        "Better performance characteristics on hot read/write paths.",
      ],
    },
  },
];

/** Side projects — compact cards with GitHub + optional live demo; flagship opens in-app modal */
export type PersonalProject = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly techStack: readonly string[];
  readonly githubUrl: string;
  readonly liveDemoUrl?: string;
  /** Product-style flagship — “Know More” opens LifeOS modal, no outbound GitHub CTA */
  readonly flagship?: boolean;
  readonly flagshipTag?: string;
  /** One line per cell (e.g. “10+ Planned modules”) */
  readonly cardMetrics?: readonly string[];
};

export const PERSONAL_PROJECTS: readonly PersonalProject[] = [
  {
    id: "lifeos",
    name: "LifeOS",
    description:
      "An AI-powered Personal Operating System designed to unify productivity, finance, health, learning, career growth, and life management into a single intelligent platform.",
    techStack: [
      "ASP.NET Core",
      "React",
      "MySQL",
      "Redis",
      "Docker",
      "Azure",
      "OpenAI",
      "REST APIs",
    ],
    githubUrl: "https://github.com/aprajitraina",
    flagship: true,
    flagshipTag: "Flagship Project",
    cardMetrics: ["10+ Planned modules", "AI Powered", "Full stack", "Platform architecture"],
  },
  {
    id: "buildsaathi",
    name: "BuildSaathi",
    description: "AI-powered SaaS platform for contractors.",
    techStack: ["Next.js", "ASP.NET Core", "FastAPI", "MySQL"],
    githubUrl: "https://github.com/aprajitraina/buildsaathi",
    liveDemoUrl: undefined,
  },
  {
    id: "learnsphere",
    name: "LearnSphere",
    description: "Learning Management System.",
    techStack: ["React", "ASP.NET Core", "SQLite", "JWT"],
    githubUrl: "https://github.com/aprajitraina/LearnSphere",
    liveDemoUrl: undefined,
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Interactive engineering portfolio.",
    techStack: ["React", "TypeScript", "Tailwind", "Vite"],
    githubUrl: "https://github.com/aprajitraina/aprajit-portfolio",
    liveDemoUrl: undefined,
  },
];

export const EXPERIENCE = {
  company: "Ebix Technologies Ltd.",
  role: "Program Analyst – Software Engineer",
  duration: "Sep 2022 – Present",
  location: "Noida, India",
  achievements: [
    "Delivered and maintained 29+ insurance products",
    "Built high-throughput ASP.NET Core APIs",
    "Reduced API latency by 30%",
    "Developed reusable React components",
    "Enhanced POS CRM systems",
    "Improved OCR workflows",
    "Implemented workflow automation",
    "Delivered 350+ production enhancements",
    "Worked on insurer integrations",
    "Applied SOLID principles and Clean Architecture",
  ],
} as const;

/** Capability dashboard — six groups for scanning */
export const SKILL_GROUPS = [
  {
    title: "Server-side",
    items: ["C#", "ASP.NET Core", ".NET 6", ".NET 8", "Entity Framework Core", "REST APIs"],
  },
  {
    title: "Frontend",
    items: ["React.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Database",
    items: ["MySQL", "Redis"],
  },
  {
    title: "DevOps",
    items: ["Microsoft Azure", "Docker", "Azure DevOps", "Git"],
  },
  {
    title: "Architecture",
    items: ["OOP", "SOLID", "Clean Architecture", "Dependency Injection", "Design Patterns"],
  },
  {
    title: "Domain knowledge",
    items: ["InsurTech", "Carrier integrations", "Quote & policy lifecycle", "Enterprise APIs"],
  },
] as const;

export type Certification = {
  readonly title: string;
  readonly subtitle: string;
  readonly meta: string;
  readonly certificateUrl?: string;
  readonly certificateImage?: string;
  /** Optional public repo (e.g. Forage coursework fork) */
  readonly repoUrl?: string;
};

export const CERTIFICATIONS: readonly Certification[] = [
  {
    title: "JPMorgan Chase",
    subtitle: "Advanced Software Engineering",
    meta: "Forage",
    certificateUrl:
      "https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_69180e29f6e23f7a00b0764b_1769180255482_completion_certificate.pdf",
    repoUrl: "https://github.com/aprajitraina/forage-midas",
  },
  {
    title: "CertX",
    subtitle: "AI Tools Workshop",
    meta: "Workshop completion",
    certificateUrl: "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997960936",
  },
  {
    title: "AWS Academy",
    subtitle: "Cloud Foundations",
    meta: "Graduate",
    certificateUrl:
      "https://www.credly.com/badges/f8a36b50-1444-4c17-9485-4676ae53304c/linked_in_profile",
    certificateImage: "/certificates/aws-academy-cloud-foundations.png",
  },
  {
    title: "Generative AI",
    subtitle: "Foundations",
    meta: "upGrad · Microsoft",
    certificateImage: "/certificates/generative-ai-foundations.png",
  },
  {
    title: "Anthropic",
    subtitle: "Claude 101",
    meta: "Anthropic Academy · Skilljar",
    certificateUrl: "https://www.anthropic.com/learn",
    certificateImage: "/certificates/claude-101-anthropic.png",
  },
];

/** “Now” — concise professional snapshot */
export const NOW_ITEMS = [
  { label: "Building", value: "BuildSaathi", hint: "Contractor SaaS" },
  { label: "Learning", value: "Azure", hint: "Cloud & platform patterns" },
  { label: "Studying", value: "Distributed systems", hint: "Scale & reliability" },
  { label: "Preparing for", value: "Senior software roles", hint: "InsurTech · product" },
  { label: "Exploring", value: "AI-assisted development", hint: "Shipping faster safely" },
] as const;
