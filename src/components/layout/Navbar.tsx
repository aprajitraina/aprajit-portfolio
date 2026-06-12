import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { NAV_SECTIONS, SITE } from "../../data/site";
import type { SectionId } from "../../data/site";
import { ThemeToggle } from "./ThemeToggle";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar({ active }: { active: SectionId }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
        <nav
          className="flex items-center gap-3 rounded-xl border border-border/80 bg-surface/70 px-3 py-2 shadow-[var(--shadow-nav)] backdrop-blur-xl supports-[backdrop-filter]:bg-surface/55"
          aria-label="Primary"
        >
          <button
            type="button"
            onClick={() => scrollToId("home")}
            className="group flex min-w-0 shrink-0 flex-col items-start text-left"
          >
            <span className="font-mono text-[11px] tracking-wide text-muted">
              {SITE.handle}
            </span>
            <span className="truncate font-display text-sm font-semibold text-foreground">
              {SITE.name}
            </span>
          </button>

          <div className="hidden min-w-0 flex-1 justify-center md:flex">
            <ul className="flex items-center gap-1">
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
                          className="absolute inset-0 -z-10 rounded-lg bg-foreground/[0.06] ring-1 ring-foreground/[0.08]"
                          transition={{ type: "spring", stiffness: 500, damping: 38 }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border/80 text-foreground md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Toggle menu</span>
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-border bg-surface/95 px-4 py-3 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className={`flex w-full rounded-lg px-3 py-2 text-left text-sm ${
                      active === s.id
                        ? "bg-foreground/[0.06] text-foreground"
                        : "text-muted hover:bg-foreground/[0.04] hover:text-foreground"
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
