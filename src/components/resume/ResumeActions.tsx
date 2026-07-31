import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SITE } from "../../data/site";
import { AnchorButton } from "../ui/Button";

type Props = {
  className?: string;
  /** Compact: icon-only trigger for navbar */
  variant?: "default" | "compact";
};

const PANEL_WIDTH = 380;
const PANEL_HEIGHT = 520;
const CLOSE_DELAY_MS = 180;

export function ResumeActions({ className = "", variant = "default" }: Props) {
  const reduced = useReducedMotion();
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [loadPreview, setLoadPreview] = useState(false);
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0, width: PANEL_WIDTH, height: PANEL_HEIGHT });
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);
  const compact = variant === "compact";

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    const sync = () => setIsCoarsePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const positionPanel = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const margin = 12;
    const width = Math.min(PANEL_WIDTH, window.innerWidth - margin * 2);
    let left = compact ? rect.right - width : rect.left;
    left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));

    const top = rect.bottom + 8;
    const height = Math.min(PANEL_HEIGHT, window.innerHeight * 0.78);
    const maxTop = window.innerHeight - height - margin;
    setPanelPos({
      top: Math.min(top, Math.max(margin, maxTop)),
      left,
      width,
      height,
    });
  }, [compact]);

  const show = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
    setLoadPreview(true);
    requestAnimationFrame(positionPanel);
  }, [positionPanel]);

  const hide = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  }, []);

  const toggle = useCallback(() => {
    if (open) {
      window.clearTimeout(closeTimer.current);
      setOpen(false);
      return;
    }
    show();
  }, [open, show]);

  useEffect(() => {
    if (!open) return;
    positionPanel();
    const onScrollOrResize = () => positionPanel();
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [open, positionPanel]);

  useEffect(() => {
    if (!open || !isCoarsePointer) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        window.clearTimeout(closeTimer.current);
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, isCoarsePointer]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        window.clearTimeout(closeTimer.current);
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const panel = (
    <AnimatePresence>
      {open && (
        <>
          {isCoarsePointer && (
            <motion.button
              type="button"
              aria-label="Close resume preview"
              className="fixed inset-0 z-[85] bg-bg/75 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.15 }}
              onClick={() => setOpen(false)}
            />
          )}
          <motion.div
            role="dialog"
            aria-modal={isCoarsePointer}
            aria-labelledby={titleId}
            initial={reduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
            transition={{ type: "spring", damping: 34, stiffness: 420 }}
            className="fixed z-[90] flex flex-col overflow-hidden rounded-xl shadow-[var(--shadow-panel)] ring-1 ring-primary/15 glass-card"
            style={{
              top: panelPos.top,
              left: panelPos.left,
              width: panelPos.width,
              height: panelPos.height,
            }}
            onMouseEnter={isCoarsePointer ? undefined : show}
            onMouseLeave={isCoarsePointer ? undefined : hide}
          >
            <div className="shrink-0 border-b border-border/80 px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Resume</p>
              <h2 id={titleId} className="truncate font-display text-sm font-semibold text-foreground">
                {SITE.name}
              </h2>
            </div>

            <div className="min-h-0 flex-1 bg-elevated/40 p-2">
              {loadPreview ? (
                <iframe
                  title={`${SITE.name} resume preview`}
                  src={`${SITE.resumePath}#view=FitH`}
                  className="h-full w-full rounded-lg border border-border/80 bg-bg"
                />
              ) : null}
            </div>

            <div className="shrink-0 border-t border-border/80 p-3">
              <AnchorButton
                href={SITE.resumePath}
                download
                variant="primary"
                className="w-full justify-center !py-2.5 text-sm"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download Resume
              </AnchorButton>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <div
      ref={rootRef}
      className={`relative inline-flex ${className}`}
      onMouseEnter={isCoarsePointer ? undefined : show}
      onMouseLeave={isCoarsePointer ? undefined : hide}
    >
      <button
        ref={triggerRef}
        type="button"
        className={
          compact
            ? "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/80 text-muted transition-colors hover:border-primary/35 hover:bg-primary/5 hover:text-foreground"
            : "btn-liquid-secondary relative inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium"
        }
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? titleId : undefined}
        onClick={toggle}
      >
        <FileText className={compact ? "h-4 w-4" : "h-4 w-4"} aria-hidden />
        {!compact && <span>Resume</span>}
        <span className="sr-only"> — hover to preview, download inside panel</span>
      </button>

      {typeof document !== "undefined" ? createPortal(panel, document.body) : null}
    </div>
  );
}
