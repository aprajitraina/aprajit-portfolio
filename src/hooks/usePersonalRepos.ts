import { useEffect, useState } from "react";
import { GITHUB_USERNAME } from "../data/personalRepos.config";
import { loadPersonalRepos, type GitHubReposReady } from "../lib/githubRepos";

type State =
  | { phase: "loading" }
  | { phase: "ready"; result: GitHubReposReady }
  | { phase: "error"; message: string };

export function usePersonalRepos(): State {
  const [state, setState] = useState<State>({ phase: "loading" });

  useEffect(() => {
    const ac = new AbortController();
    setState({ phase: "loading" });
    loadPersonalRepos(ac.signal)
      .then((result) => {
        if (ac.signal.aborted) return;
        if (result.status === "error") {
          setState({ phase: "error", message: result.message });
        } else {
          setState({ phase: "ready", result });
        }
      })
      .catch((e: unknown) => {
        if (ac.signal.aborted) return;
        if (e instanceof DOMException && e.name === "AbortError") return;
        const message = e instanceof Error ? e.message : "Failed to load repositories.";
        setState({ phase: "error", message });
      });
    return () => ac.abort();
  }, []);

  return state;
}

export { GITHUB_USERNAME };
