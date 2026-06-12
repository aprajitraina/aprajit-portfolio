import { SITE } from "../../data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="font-mono text-xs text-muted">
          <p className="text-success">SYSTEM_STATUS: ONLINE</p>
          <p className="mt-2 text-foreground/90">
            STACK:{" "}
            <span className="text-secondary">
              ASP.NET_CORE | REACT | MYSQL | REDIS
            </span>
          </p>
          <p className="mt-2">
            LAST_DEPLOYMENT: <span className="text-foreground">2026</span>
          </p>
        </div>
        <p className="text-sm text-muted">
          Built by <span className="text-foreground">{SITE.name}</span>
        </p>
      </div>
    </footer>
  );
}
