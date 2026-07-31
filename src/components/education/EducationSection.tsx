import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  BookOpen,
  Bot,
  ChevronDown,
  ChevronUp,
  Globe,
  GraduationCap,
  Quote,
  Sparkles,
  Trophy,
} from "lucide-react";
import { useState } from "react";
import {
  CAMPUS_ACTIVITIES,
  CAMPUS_HIGHLIGHTED_QUOTE,
  CAMPUS_KEY_SKILLS,
  CampusActivity,
  EDUCATION,
} from "../../data/site";
import { DashboardSection } from "../layout/DashboardSection";

function getActivityIcon(iconType: CampusActivity["iconType"]) {
  switch (iconType) {
    case "robotics":
      return <Bot className="h-5 w-5 text-sky-400" aria-hidden />;
    case "sports":
      return <Trophy className="h-5 w-5 text-amber-400" aria-hidden />;
    case "digital":
      return <Globe className="h-5 w-5 text-emerald-400" aria-hidden />;
    case "learning":
      return <BookOpen className="h-5 w-5 text-purple-400" aria-hidden />;
    default:
      return <Award className="h-5 w-5 text-primary" aria-hidden />;
  }
}

function getActivityBadgeEmoji(iconType: CampusActivity["iconType"]) {
  switch (iconType) {
    case "robotics":
      return "🤖";
    case "sports":
      return "🏆";
    case "digital":
      return "🌐";
    case "learning":
      return "📘";
  }
}

export function EducationSection() {
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState(true);

  return (
    <DashboardSection id="education">
      <div className="max-w-none">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
              Foundation & Campus Leadership
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Education & Campus Leadership
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="group inline-flex items-center gap-2 self-start rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 font-mono text-xs font-medium text-primary transition-all duration-300 hover:border-primary/50 hover:bg-primary/20 hover:shadow-[0_0_15px_rgba(14,165,233,0.15)] sm:self-auto"
            aria-expanded={expanded}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            <span>{expanded ? "Hide Campus Panel" : "Explore Campus Activities"}</span>
            {expanded ? (
              <ChevronUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            ) : (
              <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            )}
          </button>
        </div>

        {/* Primary Education Card */}
        <div className="mt-8 space-y-4">
          {EDUCATION.map((entry, i) => (
            <motion.div
              key={entry.qualification + entry.duration}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: reduced ? 0 : i * 0.06 }}
              className="glass-card relative overflow-hidden rounded-2xl p-5 transition-[box-shadow,border-color] duration-300 sm:p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary shadow-[0_0_15px_rgba(14,165,233,0.15)]">
                    <GraduationCap className="h-6 w-6" aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                      {entry.qualification}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-secondary">{entry.institution}</p>
                    <p className="mt-1 text-xs text-muted sm:text-sm">
                      {entry.location} · {entry.duration}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="glass-badge inline-flex items-center gap-1.5 self-start px-3 py-1.5 font-mono text-xs font-medium text-primary transition-all group-hover:border-primary/40"
                >
                  <span>Campus Activities & Leadership</span>
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary/20 text-[10px]">
                    4
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Expandable Campus Activities & Leadership Panel */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={reduced ? false : { opacity: 0, height: 0, y: 8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 overflow-hidden"
            >
              {/* Panel Header */}
              <div className="rounded-2xl border border-border/80 bg-bg/40 p-6 backdrop-blur-md sm:p-8">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-secondary uppercase tracking-[0.18em]">
                    <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />
                    Extracurricular & Leadership
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Campus Activities & Leadership
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base sm:leading-relaxed">
                    Beyond academics, I actively participated in technical competitions, sports,
                    leadership roles, and digital initiatives that helped shape my collaboration,
                    communication, and problem-solving abilities.
                  </p>
                </div>

                {/* Activity Cards Grid */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:gap-6">
                  {CAMPUS_ACTIVITIES.map((activity, idx) => (
                    <motion.div
                      key={activity.id}
                      initial={reduced ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-5%" }}
                      transition={{ duration: 0.38, delay: reduced ? 0 : idx * 0.07 }}
                      whileHover={reduced ? undefined : { y: -4, scale: 1.01 }}
                      className="glass-card group relative flex flex-col justify-between rounded-xl p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_4px_20px_rgba(14,165,233,0.12)] sm:p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/70 px-3 py-1 font-mono text-xs font-medium text-foreground/90 shadow-sm backdrop-blur-sm">
                            <span>{getActivityBadgeEmoji(activity.iconType)}</span>
                            <span>{activity.category}</span>
                          </span>
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-bg/60 shadow-inner group-hover:border-primary/30 group-hover:bg-primary/10">
                            {getActivityIcon(activity.iconType)}
                          </div>
                        </div>

                        <h4 className="mt-4 font-display text-base font-semibold text-foreground sm:text-lg">
                          {activity.title}
                        </h4>

                        <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm sm:leading-relaxed">
                          {activity.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Key Skills Gained Chips */}
                <div className="mt-10 border-t border-border/60 pt-8">
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-secondary">
                    Key Skills Gained
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {CAMPUS_KEY_SKILLS.map((skill, idx) => (
                      <motion.span
                        key={skill}
                        initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.25, delay: reduced ? 0 : idx * 0.02 }}
                        whileHover={reduced ? undefined : { scale: 1.05, y: -1 }}
                        className="glass-badge cursor-default px-3 py-1.5 font-mono text-xs text-foreground/90 transition-colors duration-200 hover:border-primary/40 hover:text-primary"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Highlighted Quote Section */}
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                  className="relative mt-8 overflow-hidden rounded-xl border border-primary/25 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-5 backdrop-blur-sm sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <Quote className="h-5 w-5" aria-hidden />
                    </div>
                    <blockquote className="min-w-0 flex-1">
                      <p className="font-display text-sm font-medium italic leading-relaxed text-foreground sm:text-base sm:leading-relaxed">
                        &ldquo;{CAMPUS_HIGHLIGHTED_QUOTE}&rdquo;
                      </p>
                      <footer className="mt-2 font-mono text-[11px] uppercase tracking-wider text-secondary">
                        — Engineering Philosophy
                      </footer>
                    </blockquote>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardSection>
  );
}
