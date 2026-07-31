/**
 * Add repos here before or alongside GitHub API data.
 * Useful for private mirrors, WIP, or when you want custom copy.
 * Same `name` as a GitHub repo replaces the API row for that repo.
 */
import type { GitHubRepoSummary } from "../types/githubRepo";

export const MANUAL_REPOS: GitHubRepoSummary[] = [
  // Example (uncomment and edit when ready):
  // {
  //   name: "my-side-project",
  //   full_name: "aprajitraina/my-side-project",
  //   html_url: "https://github.com/aprajitraina/my-side-project",
  //   description: "Short description shown on the card.",
  //   fork: false,
  //   archived: false,
  //   stargazers_count: 0,
  //   forks_count: 0,
  //   language: "C#",
  //   updated_at: new Date().toISOString(),
  // },
];
