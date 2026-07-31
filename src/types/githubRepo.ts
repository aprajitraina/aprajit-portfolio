/** Normalized public repo row for the portfolio UI (GitHub API + manual). */
export type GitHubRepoSummary = {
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
