import { motion, useReducedMotion } from "framer-motion";
import { Layers, LineChart } from "lucide-react";
import { Button } from "../ui/Button";
import { ResumeActions } from "../resume/ResumeActions";
import { DashboardSection } from "../layout/DashboardSection";
import { SITE } from "../../data/site";
import { InsurTechOrchestration } from "./InsurTechOrchestration";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ block: "start" });
}

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const reduced = Boolean(reducedMotion);

  return (
    <DashboardSection
      id="home"
      variant="hero"
      showIntelligence={false}
      className="relative overflow-hidden border-b border-border/40 pt-28 sm:pt-36"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[min(52vh,520px)] bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(0,200,255,0.14),transparent)]" />

      <div className="relative grid grid-cols-1 gap-12 xl:grid-cols-[minmax(260px,1.22fr)_auto_minmax(220px,0.78fr)] xl:items-center xl:gap-10 2xl:grid-cols-[minmax(280px,1.28fr)_auto_minmax(220px,0.72fr)] 2xl:gap-14">
        <motion.div
          className="min-w-0 space-y-6 text-left sm:space-y-7 xl:min-w-[260px] xl:space-y-8 xl:self-start xl:pt-1 2xl:min-w-[280px]"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="space-y-5 sm:space-y-6">
            <a href="/" className="inline-flex min-h-10 items-center gap-2 font-mono text-sm text-primary hover:underline">
              ← Current portfolio
            </a>
            <p className="font-hero-display text-[clamp(2.25rem,5vw+1rem,6rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-foreground">
              {SITE.name}
            </p>
            <p className="font-hero-display text-2xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-3xl lg:text-[2rem] xl:text-[2.125rem]">
              <span className="bg-gradient-to-r from-[#00C8FF] to-[#3B82F6] bg-clip-text font-bold text-transparent">
                {SITE.brandTagline}
              </span>
            </p>
          </div>
          <motion.p
            className="max-w-2xl text-[15px] font-medium leading-relaxed text-muted sm:text-base"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04 }}
          >
            {SITE.role}
          </motion.p>
          <motion.h1
            id="hero-heading"
            className="max-w-2xl font-display text-[1.65rem] font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.55rem] lg:leading-[1.08]"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
          >
            {SITE.headline}
          </motion.h1>
          <motion.p
            className="max-w-2xl text-[15px] leading-relaxed text-muted sm:text-lg sm:leading-relaxed"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {SITE.summary}
          </motion.p>
        </motion.div>

        <motion.span
          className="glass-surface relative mx-auto flex w-fit shrink-0 overflow-hidden rounded-full shadow-[0_0_32px_rgba(0,200,255,0.14)] ring-1 ring-primary/35 xl:mx-0 xl:self-center"
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.06 }}
        >
          <img
            src={SITE.heroPortraitSrc}
            alt={`${SITE.name} — portrait`}
            width={320}
            height={320}
            className="h-36 w-36 object-cover object-[50%_18%] sm:h-40 sm:w-40 lg:h-44 lg:w-44 xl:h-[11.5rem] xl:w-[11.5rem] 2xl:h-48 2xl:w-48"
            decoding="async"
            fetchPriority="high"
          />
        </motion.span>

        <motion.div
          className="min-w-0 xl:opacity-[0.92] xl:ring-1 xl:ring-white/[0.04]"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
        >
          <InsurTechOrchestration />
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-4 xl:col-span-3"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {SITE.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 + i * 0.05 }}
              className="glass-metric rounded-xl px-4 py-3 sm:px-5 sm:py-4"
            >
              <p className="font-display text-xl font-semibold tabular-nums text-foreground sm:text-2xl">
                {s.value}
              </p>
              <p className="mt-1 text-[11px] font-medium leading-snug text-muted sm:text-xs">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-3 xl:col-span-3"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
        >
          <Button
            onClick={() => scrollTo("architecture")}
            className="gap-2"
            aria-label="View architecture section"
          >
            <Layers className="h-4 w-4" aria-hidden />
            View Architecture
          </Button>
          <Button variant="secondary" onClick={() => scrollTo("projects")} className="gap-2">
            <LineChart className="h-4 w-4" aria-hidden />
            Explore Projects
          </Button>
          <ResumeActions />
        </motion.div>
      </div>
    </DashboardSection>
  );
}
