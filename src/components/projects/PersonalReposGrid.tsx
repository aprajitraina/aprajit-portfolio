import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, GitBranch, GitFork, Star } from "lucide-react";
import { useState } from "react";
import { SITE } from "../../data/site";
import { GITHUB_USERNAME, usePersonalRepos } from "../../hooks/usePersonalRepos";
import type { GitHubRepoSummary } from "../../types/githubRepo";
import { RepoBriefModal } from "./RepoBriefModal";

function formatUpdated(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function RepoCard({
  repo,
  index,
  reduced,
  onOpenBrief,
}: {
  repo: GitHubRepoSummary;
  index: number;
  reduced: boolean | null;
  onOpenBrief: (r: GitHubRepoSummary) => void;
}) {
  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.35, delay: reduced ? 0 : Math.min(index * 0.03, 0.3) }}
      className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface/60 transition-colors hover:border-primary/35"
    >
      <button
        type="button"
        onClick={() => onOpenBrief(repo)}
        className="flex flex-1 flex-col p-4 text-left outline-none transition-colors hover:bg-foreground/[0.02] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary/80"
        aria-label={`Open brief for ${repo.name}`}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="flex min-w-0 items-center gap-1.5 font-mono text-sm font-semibold text-foreground">
            <GitBranch className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden />
            <span className="break-all">{repo.name}</span>
          </h3>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-wide text-secondary">
            Brief
          </span>
        </div>
        <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-muted">
          {repo.description?.trim() || "No description provided."}
        </p>
      </button>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-border bg-bg/30 px-4 py-3 font-mono text-[10px] text-muted">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {repo.language && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden />
              {repo.language}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Star className="h-3 w-3" aria-hidden />
            {repo.stargazers_count}
          </span>
          <span className="inline-flex items-center gap-1">
            <GitFork className="h-3 w-3" aria-hidden />
            {repo.forks_count}
          </span>
          {repo.fork && (
            <span className="rounded border border-border px-1.5 py-0.5 text-[9px] uppercase tracking-wide text-muted">
              Fork
            </span>
          )}
          <span className="text-[10px]">Updated {formatUpdated(repo.updated_at)}</span>
        </div>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-border px-2 py-1 text-[10px] font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          GitHub ↗
        </a>
      </div>
    </motion.article>
  );
}

export function PersonalReposGrid() {
  const reduced = useReducedMotion();
  const state = usePersonalRepos();
  const [briefRepo, setBriefRepo] = useState<GitHubRepoSummary | null>(null);

  return (
    <>
      <RepoBriefModal repo={briefRepo} onClose={() => setBriefRepo(null)} />

      {state.phase === "loading" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading repositories">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-xl border border-border bg-surface/40"
            />
          ))}
        </div>
      )}

      {state.phase === "error" && (
        <div
          className="flex flex-col gap-4 rounded-xl border border-border bg-surface/60 p-6 text-sm text-muted"
          role="alert"
        >
          <div className="flex gap-3 text-foreground">
            <AlertCircle className="h-5 w-5 shrink-0 text-secondary" aria-hidden />
            <div>
              <p className="font-medium">Could not load GitHub repositories</p>
              <p className="mt-1 text-muted">{state.message}</p>
            </div>
          </div>
          <p>
            Add repos in{" "}
            <code className="rounded bg-raised px-1.5 py-0.5 font-mono text-xs text-foreground">
              src/data/personalRepos.manual.ts
            </code>{" "}
            or view your profile on{" "}
            <a className="text-primary underline-offset-2 hover:underline" href={SITE.social.github}>
              GitHub
            </a>
            .
          </p>
        </div>
      )}

      {state.phase === "ready" && state.result.repos.length === 0 && (
        <div className="rounded-xl border border-dashed border-border bg-surface/40 p-8 text-center text-sm text-muted">
          <p>No repositories to show yet.</p>
          <p className="mt-2">
            Populate{" "}
            <code className="rounded bg-raised px-1.5 py-0.5 font-mono text-xs text-foreground">
              personalRepos.manual.ts
            </code>{" "}
            or confirm <span className="font-mono text-foreground">{GITHUB_USERNAME}</span> has public
            repos on GitHub.
          </p>
        </div>
      )}

      {state.phase === "ready" && state.result.repos.length > 0 && (
        <div>
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-mono text-xs text-muted">
              Source:{" "}
              <a
                href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="text-secondary hover:underline"
              >
                github.com/{GITHUB_USERNAME}
              </a>
              {state.result.status === "manual-only" && (
                <span className="ml-2 rounded border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide">
                  Manual list
                </span>
              )}
            </p>
            <p className="text-xs text-muted sm:text-right">
              Click the card for a brief; use <span className="font-mono text-foreground">GitHub ↗</span> for
              the repo.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {state.result.repos.map((repo, i) => (
              <RepoCard
                key={repo.full_name}
                repo={repo}
                index={i}
                reduced={reduced}
                onOpenBrief={setBriefRepo}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
