import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandMarkCompact } from "../brand/BrandMark";

export function BootScreenOverlay({ open }: { open: boolean }) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="boot"
          role="status"
          aria-live="polite"
          aria-busy="true"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg px-6"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <BrandMarkCompact sizeClass="h-[4.25rem] w-[4.25rem] sm:h-20 sm:w-20" className="mb-10" />
          <div className="flex min-h-[3.25rem] flex-col items-center gap-2 text-center">
            <motion.p
              className="font-mono text-[11px] tracking-[0.22em] text-[var(--brand-cyan)] sm:text-xs"
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
            >
              Initializing Architecture…
            </motion.p>
            <motion.p
              className="text-sm text-muted"
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.38 }}
            >
              Loading Platform…
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
