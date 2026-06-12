import { motion, useReducedMotion } from "framer-motion";
import { Download, Layers, LineChart } from "lucide-react";
import { AnchorButton, Button } from "../ui/Button";
import { SITE } from "../../data/site";
import { DataFlowDiagram } from "./DataFlowDiagram";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative scroll-mt-28 border-b border-border/60 pb-16 pt-28 sm:pt-32"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-6">
        <div className="lg:col-span-7">
          <motion.p
            className="font-mono text-xs tracking-[0.2em] text-secondary sm:text-sm"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            [{SITE.handle}]
          </motion.p>
          <motion.p
            className="mt-3 text-sm text-muted sm:text-base"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            {SITE.role}
          </motion.p>
          <motion.h1
            id="hero-heading"
            className="mt-6 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.35rem] lg:leading-[1.15]"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            {SITE.headline}
          </motion.h1>
          <motion.p
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            {SITE.summary}
          </motion.p>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {SITE.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.05 }}
                className="rounded-xl border border-border bg-surface/60 px-3 py-3"
              >
                <dt className="text-[11px] text-muted">{s.label}</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-foreground">
                  {s.value}
                </dd>
              </motion.div>
            ))}
          </dl>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
          >
            <Button
              onClick={() => scrollTo("architecture")}
              className="gap-2"
              aria-label="View architecture section"
            >
              <Layers className="h-4 w-4" aria-hidden />
              View Architecture
            </Button>
            <Button
              variant="secondary"
              onClick={() => scrollTo("projects")}
              className="gap-2"
            >
              <LineChart className="h-4 w-4" aria-hidden />
              Explore Projects
            </Button>
            <AnchorButton variant="secondary" href={SITE.resumePath} download>
              <Download className="h-4 w-4" aria-hidden />
              Download Resume
            </AnchorButton>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <DataFlowDiagram />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
