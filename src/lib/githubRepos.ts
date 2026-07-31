import {
  GITHUB_FETCH_ENABLED,
  GITHUB_HIDE_ARCHIVED,
  GITHUB_HIDE_FORKS,
  GITHUB_USERNAME,
  REPO_NAMES_TO_EXCLUDE,
} from "../data/personalRepos.config";
import { MANUAL_REPOS } from "../data/personalRepos.manual";
import type { GitHubRepoSummary } from "../types/githubRepo";

type GitHubApiRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
};

function toSummary(r: GitHubApiRepo): GitHubRepoSummary {
  return {
    name: r.name,
    full_name: r.full_name,
    html_url: r.html_url,
    description: r.description,
    fork: r.fork,
    archived: r.archived,
    stargazers_count: r.stargazers_count,
    forks_count: r.forks_count,
    language: r.language,
    updated_at: r.updated_at,
  };
}

function shouldInclude(repo: GitHubRepoSummary): boolean {
  const block = new Set(REPO_NAMES_TO_EXCLUDE.map((n) => n.toLowerCase()));
  if (block.has(repo.name.toLowerCase())) return false;
  if (GITHUB_HIDE_ARCHIVED && repo.archived) return false;
  if (GITHUB_HIDE_FORKS && repo.fork) return false;
  return true;
}

function mergeManualWithRemote(remote: GitHubRepoSummary[]): GitHubRepoSummary[] {
  const byName = new Map<string, GitHubRepoSummary>();
  for (const r of remote) {
    if (shouldInclude(r)) byName.set(r.name.toLowerCase(), r);
  }
  for (const m of MANUAL_REPOS) {
    if (!shouldInclude(m)) continue;
    byName.set(m.name.toLowerCase(), m);
  }
  return [...byName.values()].sort(
    (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
  );
}

export async function fetchUserRepos(
  username: string,
  signal?: AbortSignal,
): Promise<GitHubRepoSummary[]> {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&type=owner`;
  const res = await fetch(url, {
    signal,
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(
      res.status === 403
        ? "GitHub rate limit or access denied. Try again in an hour, or add entries in personalRepos.manual.ts."
        : `GitHub API error (${res.status}). ${text.slice(0, 120)}`,
    );
  }
  const data = (await res.json()) as GitHubApiRepo[];
  if (!Array.isArray(data)) {
    throw new Error("Unexpected GitHub API response.");
  }
  return data.map(toSummary);
}

export type GitHubReposResult =
  | { status: "ok"; repos: GitHubRepoSummary[] }
  | { status: "error"; message: string }
  | { status: "manual-only"; repos: GitHubRepoSummary[] };

export type GitHubReposReady = Extract<GitHubReposResult, { status: "ok" | "manual-only" }>;

export async function loadPersonalRepos(signal?: AbortSignal): Promise<GitHubReposResult> {
  const manualFiltered = MANUAL_REPOS.filter(shouldInclude);

  if (!GITHUB_FETCH_ENABLED) {
    return {
      status: "manual-only",
      repos: [...manualFiltered].sort(
        (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
      ),
    };
  }

  try {
    const remote = await fetchUserRepos(GITHUB_USERNAME, signal);
    const merged = mergeManualWithRemote(remote);
    return { status: "ok", repos: merged };
  } catch (e) {
    if (signal?.aborted || (e instanceof DOMException && e.name === "AbortError")) {
      throw e;
    }
    const message = e instanceof Error ? e.message : "Failed to load repositories.";
    if (manualFiltered.length > 0) {
      return {
        status: "ok",
        repos: [...manualFiltered].sort(
          (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
        ),
      };
    }
    return { status: "error", message };
  }
}
