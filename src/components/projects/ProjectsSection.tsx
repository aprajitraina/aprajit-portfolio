import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, GitBranch, Sparkles } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import {
  OTHER_PROJECTS,
  PROFESSIONAL_PROJECTS,
  type PersonalProject,
  type ProfessionalProject,
} from "../../data/site";
import { DashboardSection } from "../layout/DashboardSection";

const LifeOSModal = lazy(() =>
  import("./LifeOSModal").then(({ LifeOSModal }) => ({ default: LifeOSModal })),
);
const ProfessionalProjectModal = lazy(() =>
  import("./ProfessionalProjectModal").then(({ ProfessionalProjectModal }) => ({
    default: ProfessionalProjectModal,
  })),
);

const cardBase =
  "group/card glass-card relative flex h-full flex-col overflow-hidden p-5 transition-[box-shadow] duration-300";

function ProfessionalCard({
  project,
  index,
  reduced,
  onDetails,
}: {
  project: ProfessionalProject;
  index: number;
  reduced: boolean | null;
  onDetails: (p: ProfessionalProject) => void;
}) {
  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.4, delay: reduced ? 0 : Math.min(index * 0.05, 0.2) }}
      className={cardBase}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_100%_0%,rgba(14,165,233,0.07),transparent_50%)] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
      <div className="relative flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
            {project.name}
          </h3>
        </div>
        {project.duration ? (
          <p className="relative mt-1 font-mono text-[10px] text-muted">{project.duration}</p>
        ) : null}
        <p className="relative mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="relative mt-3 flex flex-wrap gap-1.5">
          {project.techStack.map((t) => (
            <span key={t} className="glass-badge px-2 py-0.5 font-mono text-[10px] text-foreground/90">
              {t}
            </span>
          ))}
        </div>
        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4">
          <span className="glass-badge inline-flex max-w-[70%] items-center rounded-full border-primary/30 bg-primary/[0.12] px-2.5 py-0.5 font-mono text-[10px] text-primary">
            {project.architectureBadge}
          </span>
          <button
            type="button"
            onClick={() => onDetails(project)}
            className="group/btn inline-flex items-center gap-1 font-mono text-xs font-medium text-foreground transition-colors hover:text-primary"
          >
            View details
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function FlagshipLifeOSCard({
  project,
  reduced,
  onKnowMore,
}: {
  project: PersonalProject;
  reduced: boolean | null;
  onKnowMore: () => void;
}) {
  const metrics = project.cardMetrics ?? [];

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${cardBase} relative overflow-hidden border border-primary/25 ring-1 ring-primary/15 sm:p-6 lg:p-7`}
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/[0.09] blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(14,165,233,0.06),transparent_55%)]" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-3 w-3" aria-hidden />
              {project.flagshipTag}
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((t) => (
              <span key={t} className="glass-badge px-2 py-0.5 font-mono text-[10px] text-foreground/90 sm:text-[11px]">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="grid w-full shrink-0 grid-cols-2 gap-2 sm:max-w-xs lg:w-64">
          {metrics.map((text, mi) => (
            <motion.div
              key={text}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: reduced ? 0 : 0.08 + mi * 0.05 }}
              className="glass-metric rounded-xl px-3 py-2.5 text-center sm:px-4 sm:py-3"
            >
              <p className="text-[11px] font-semibold leading-snug text-foreground sm:text-xs">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="relative mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-border/60 pt-5">
        <button
          type="button"
          onClick={onKnowMore}
          className="btn-liquid-primary inline-flex min-h-[44px] items-center justify-center gap-2 px-6 py-2.5 font-mono text-sm font-semibold"
        >
          Know More
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </motion.article>
  );
}

function PersonalCard({
  project,
  index,
  reduced,
}: {
  project: PersonalProject;
  index: number;
  reduced: boolean | null;
}) {
  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.38, delay: reduced ? 0 : Math.min(index * 0.05, 0.2) }}
      className={cardBase}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_100%_0%,rgba(14,165,233,0.06),transparent_50%)] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
      <div className="relative flex flex-1 flex-col">
        <h3 className="font-display text-base font-semibold tracking-tight text-foreground">{project.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.techStack.map((t) => (
            <span key={t} className="glass-badge px-2 py-0.5 font-mono text-[10px] text-foreground/90">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-border/60 pt-4">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-liquid-secondary inline-flex flex-1 items-center justify-center gap-2 py-2.5 font-mono text-xs font-semibold sm:flex-none sm:px-4"
            >
              <GitBranch className="h-3.5 w-3.5" aria-hidden />
              GitHub
            </a>
          ) : null}
          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-liquid-primary inline-flex flex-1 items-center justify-center gap-1.5 py-2.5 font-mono text-xs font-semibold sm:flex-none sm:px-4"
            >
              {project.liveDemoLabel ?? "Live demo"}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          ) : (
            <span className="inline-flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/70 py-2.5 font-mono text-[10px] text-muted sm:flex-none sm:min-w-[7rem]">
              Demo soon
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const reduced = useReducedMotion();
  const [modalProject, setModalProject] = useState<ProfessionalProject | null>(null);
  const [lifeOSOpen, setLifeOSOpen] = useState(false);

  return (
    <>
      <Suspense fallback={<span className="sr-only" role="status">Opening project…</span>}>
        {modalProject && (
          <ProfessionalProjectModal project={modalProject} onClose={() => setModalProject(null)} />
        )}
        {lifeOSOpen && <LifeOSModal open onClose={() => setLifeOSOpen(false)} />}
      </Suspense>

      <DashboardSection id="projects">
        <div className="w-full">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12%" }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">Ebix · production</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Professional Projects
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Production systems, insurer integrations, and business-critical platforms built during my
              professional experience.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
            {PROFESSIONAL_PROJECTS.map((p, i) => (
              <ProfessionalCard
                key={p.id}
                project={p}
                index={i}
                reduced={reduced}
                onDetails={setModalProject}
              />
            ))}
          </div>

          <section
            id="personal-projects"
            className="scroll-mt-24 border-t border-border/60 pt-16 sm:pt-20"
            aria-labelledby="personal-projects-heading"
          >
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl"
            >
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">Beyond resume</p>
              <h2
                id="personal-projects-heading"
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Other Projects
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Side builds and experiments not listed on my resume — included here to show product thinking and
                full stack exploration beyond professional work.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
              {OTHER_PROJECTS.map((p, i) => {
                const personalIndex = OTHER_PROJECTS.slice(0, i).filter((x) => !x.flagship).length;
                return (
                  <div
                    key={p.id}
                    className={
                      p.flagship ? "col-span-full sm:col-span-2 xl:col-span-3" : "min-w-0"
                    }
                  >
                    {p.flagship ? (
                      <FlagshipLifeOSCard
                        project={p}
                        reduced={reduced}
                        onKnowMore={() => setLifeOSOpen(true)}
                      />
                    ) : (
                      <PersonalCard project={p} index={personalIndex} reduced={reduced} />
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </DashboardSection>
    </>
  );
}
