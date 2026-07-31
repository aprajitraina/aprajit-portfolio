/**
 * GitHub integration for the Personal projects section.
 *
 * 1. Public API: set `VITE_GITHUB_USERNAME` in `.env` (see `.env.example`). Repos load at runtime.
 * 2. Manual entries: add objects to `MANUAL_REPOS` in `personalRepos.manual.ts` (merged with API, manual wins on name).
 * 3. Exclude repos: add names (case-insensitive) to `REPO_NAMES_TO_EXCLUDE`.
 */

const rawUsername = import.meta.env.VITE_GITHUB_USERNAME?.trim();
export const GITHUB_USERNAME = rawUsername && rawUsername.length > 0 ? rawUsername : "aprajitraina";

/** Set to `false` in `.env` as `VITE_GITHUB_FETCH=false` to show only `MANUAL_REPOS`. */
export const GITHUB_FETCH_ENABLED = import.meta.env.VITE_GITHUB_FETCH !== "false";

/** Hide archived repos from the grid. */
export const GITHUB_HIDE_ARCHIVED = true;

/** Hide forked repos (set to false to list forks, e.g. coursework). */
export const GITHUB_HIDE_FORKS = false;

/** Repo `name` values to hide (e.g. fork you do not want listed). */
export const REPO_NAMES_TO_EXCLUDE: readonly string[] = [
  // "repo-to-hide",
];
