import { useEffect } from "react";
import { ArchitecturePlayground } from "./components/architecture/ArchitecturePlayground";
import { CertificationsSection } from "./components/certifications/CertificationsSection";
import { ContactSection } from "./components/contact/ContactSection";
import { ExperienceSection } from "./components/experience/ExperienceSection";
import { HeroSection } from "./components/hero/HeroSection";
import { Footer } from "./components/layout/Footer";
import { GlowBackground } from "./components/layout/GlowBackground";
import { Navbar } from "./components/layout/Navbar";
import { ProjectsSection } from "./components/projects/ProjectsSection";
import { SkillsSection } from "./components/skills/SkillsSection";
import { SITE } from "./data/site";
import { useActiveSection } from "./hooks/useActiveSection";

const jsonLdBase = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "Software Engineer",
  email: SITE.social.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressCountry: "IN",
  },
  sameAs: [SITE.social.linkedin, SITE.social.github],
  knowsAbout: [
    "ASP.NET Core",
    "C#",
    "React",
    "MySQL",
    "Redis",
    "Clean Architecture",
    "REST APIs",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Ebix Technologies Ltd.",
  },
} as const;

export default function App() {
  const active = useActiveSection();

  const siteUrl =
    typeof globalThis !== "undefined" && "location" in globalThis
      ? (globalThis as unknown as { location: { origin: string } }).location.origin
      : "";

  const jsonLd = { ...jsonLdBase, ...(siteUrl ? { url: siteUrl } : {}) };

  useEffect(() => {
    document.title = `${SITE.name} | .NET Full Stack Engineer`;
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#home"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition-all duration-200 focus:translate-y-0 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      >
        Skip to content
      </a>
      <GlowBackground />
      <Navbar active={active} />
      <main>
        <HeroSection />
        <ArchitecturePlayground />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
