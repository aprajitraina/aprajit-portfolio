import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { BrandMarkNav } from "../brand/BrandMark";
import { ResumeActions } from "../resume/ResumeActions";
import { NAV_SECTIONS, SITE } from "../../data/site";
import type { SectionId } from "../../data/site";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  el?.scrollIntoView({ block: "start" });
}

export function Navbar({ active }: { active: SectionId }) {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        document.getElementById("archive-menu")?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div>
        <div className="mx-auto max-w-[min(100%,1680px)] px-4 pt-3 sm:px-6 lg:px-8">
          <nav
            className="glass-nav flex items-center gap-3 rounded-xl px-3 py-2"
            aria-label="Primary"
          >
            <button
              type="button"
              onClick={() => scrollToId("home")}
              className="group flex min-w-0 shrink-0 items-center gap-2.5 text-left sm:gap-3"
            >
              <span
                className="glass-surface flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-white/[0.08] sm:h-10 sm:w-10 sm:rounded-xl"
                style={{ overflow: "visible" }}
              >
                <BrandMarkNav />
              </span>
              <span className="flex min-w-0 flex-col items-start gap-0.5">
                <span className="truncate font-display text-sm font-semibold tracking-tight text-foreground sm:text-[0.95rem]">
                  {SITE.name}
                </span>
                <span className="text-[11px] font-medium leading-none text-muted sm:text-xs">Portfolio archive</span>
              </span>
            </button>

            <div className="hidden min-w-0 flex-1 justify-center xl:flex">
              <ul className="flex items-center gap-0.5">
                {NAV_SECTIONS.map((s) => {
                  const isActive = active === s.id;
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => scrollToId(s.id)}
                        className={`relative rounded-lg px-3 py-1.5 text-sm transition-colors ${
                          isActive ? "text-foreground" : "text-muted hover:text-foreground"
                        }`}
                      >
                        {s.label}
                        {isActive && (
                          <motion.span
                            layoutId="nav-pill"
                            className="absolute inset-0 -z-10 rounded-lg bg-primary/10 ring-1 ring-primary/25"
                            transition={{ type: "spring", stiffness: 500, damping: 38 }}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
              <ResumeActions variant="compact" className="hidden sm:inline-flex" />
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border/90 text-foreground transition-colors hover:border-primary/35 hover:bg-primary/5 xl:hidden"
                id="archive-menu"
                aria-expanded={open}
                aria-controls={open ? "mobile-nav" : undefined}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
                <span className="sr-only">Toggle menu</span>
              </button>
            </div>
          </nav>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            style={{ maxHeight: "calc(100dvh - 76px)", overflowY: "auto" }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="pointer-events-auto border-b border-white/[0.06] bg-[rgba(8,12,22,0.88)] px-4 py-3 backdrop-blur-2xl supports-[backdrop-filter]:bg-[rgba(8,12,22,0.75)] xl:hidden"
          >
            <div className="mb-3 flex items-center gap-3 border-b border-white/[0.06] pb-3">
              <span
                className="glass-surface flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/[0.08]"
                style={{ overflow: "visible" }}
              >
                <BrandMarkNav />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-foreground">{SITE.name}</p>
                <p className="text-xs text-muted">Portfolio archive</p>
              </div>
            </div>
            <ul className="flex flex-col gap-1">
              {NAV_SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className={`flex w-full rounded-lg px-3 py-2 text-left text-sm ${
                      active === s.id
                        ? "bg-primary/10 text-foreground"
                        : "text-muted hover:bg-white/[0.04] hover:text-foreground"
                    }`}
                    onClick={() => {
                      setOpen(false);
                      scrollToId(s.id);
                    }}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-white/[0.06] pt-3 sm:hidden">
              <ResumeActions className="w-full [&>button]:h-10 [&>button]:w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
