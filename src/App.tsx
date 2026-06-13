import { useEffect, useState } from "react";
import { PlatformArchitectureSection } from "./components/architecture/PlatformArchitectureSection";
import { CertificationsSection } from "./components/certifications/CertificationsSection";
import { ContactSection } from "./components/contact/ContactSection";
import { NowSection } from "./components/now/NowSection";
import { ExperienceSection } from "./components/experience/ExperienceSection";
import { HeroSection } from "./components/hero/HeroSection";
import { Footer } from "./components/layout/Footer";
import { GlowBackground } from "./components/layout/GlowBackground";
import { BootScreenOverlay } from "./components/layout/BootScreen";
import { Navbar } from "./components/layout/Navbar";
import { ProjectsSection } from "./components/projects/ProjectsSection";
import { SkillsSection } from "./components/skills/SkillsSection";
import { SITE } from "./data/site";
import { useActiveSection } from "./hooks/useActiveSection";

const jsonLdBase = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "Software Engineer — InsurTech & distributed systems",
  email: SITE.social.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressCountry: "IN",
  },
  sameAs: [SITE.social.linkedin, SITE.social.github, SITE.social.pinterest, SITE.social.substack],
  knowsAbout: [
    "ASP.NET Core",
    "C#",
    "React",
    "MySQL",
    "Redis",
    "Docker",
    "Microsoft Azure",
    "Azure DevOps",
    "Clean Architecture",
    "REST APIs",
    "Insurance technology",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Ebix Technologies Ltd.",
  },
} as const;

export default function App() {
  const [bootVisible, setBootVisible] = useState(true);
  const active = useActiveSection();

  const siteUrl =
    typeof globalThis !== "undefined" && "location" in globalThis
      ? (globalThis as unknown as { location: { origin: string } }).location.origin
      : "";

  const jsonLd = { ...jsonLdBase, ...(siteUrl ? { url: siteUrl } : {}) };

  useEffect(() => {
    document.title = `${SITE.name} | InsurTech & Distributed Systems`;
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setBootVisible(false), 1500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!bootVisible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [bootVisible]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#home"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition-all duration-200 focus:translate-y-0 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        Skip to content
      </a>
      <BootScreenOverlay open={bootVisible} />
      <GlowBackground />
      <Navbar active={active} />
      <main>
        <HeroSection />
        <PlatformArchitectureSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <CertificationsSection />
        <NowSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
