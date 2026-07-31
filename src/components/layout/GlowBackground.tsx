import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

export function GlowBackground() {
  const reduce = useReducedMotion();
  const rafRef = useRef<number | null>(null);
  const pendingRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reduce) return;
    const root = document.documentElement;

    const onMove = (e: MouseEvent) => {
      pendingRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const { x, y } = pendingRef.current;
        root.style.setProperty("--spot-x", `${(x / window.innerWidth) * 100}%`);
        root.style.setProperty("--spot-y", `${(y / window.innerHeight) * 100}%`);
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [reduce]);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-bg" />
      {!reduce && (
        <motion.div
          className="absolute -left-[18%] top-[-20%] h-[58vh] w-[58vh] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(14,165,233,0.2) 0%, rgba(14,165,233,0.07) 45%, transparent 70%)",
            filter: "blur(1px)",
            opacity: "var(--glow-primary-opacity)",
          }}
          animate={{ x: [0, 20, 0], y: [0, 14, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      {!reduce && (
        <motion.div
          className="absolute -right-[12%] bottom-[-18%] h-[52vh] w-[52vh] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(56,189,248,0.14) 0%, rgba(56,189,248,0.05) 50%, transparent 72%)",
            filter: "blur(1px)",
            opacity: "var(--glow-secondary-opacity)",
          }}
          animate={{ x: [0, -18, 0], y: [0, -12, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "100% 44px",
        }}
      />
    </div>
  );
}
