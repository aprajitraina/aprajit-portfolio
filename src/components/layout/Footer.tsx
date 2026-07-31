import { BrandMarkCompact } from "../brand/BrandMark";
import { SITE } from "../../data/site";

export function Footer() {
  return (
    <footer className="border-t border-border/50 glass-surface rounded-none border-x-0 border-b-0 py-10 shadow-none">
      <div className="mx-auto flex max-w-[min(100%,1680px)] flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex items-center gap-3">
            <BrandMarkCompact sizeClass="h-9 w-9 sm:h-10 sm:w-10" />
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold tracking-tight text-foreground">{SITE.name}</p>
              <p className="text-xs text-muted">{SITE.brandTagline}</p>
            </div>
          </div>
          <div className="hidden h-8 w-px shrink-0 bg-border/60 sm:block" aria-hidden />
          <div className="font-mono text-xs text-muted">
            <p className="text-success">SYSTEM_STATUS: ONLINE</p>
            <p className="mt-2 text-foreground/90">
              STACK:{" "}
              <span className="text-secondary">
                ASP.NET_CORE | REACT | MYSQL | REDIS | DOCKER | AZURE_DEVOPS
              </span>
            </p>
            <p className="mt-2">
              LAST_DEPLOYMENT: <span className="text-foreground">2026</span>
            </p>
          </div>
        </div>
        <p className="text-sm text-muted">
          Built by <span className="text-foreground">{SITE.name}</span>
        </p>
      </div>
    </footer>
  );
}
