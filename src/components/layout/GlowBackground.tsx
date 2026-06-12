import { motion, useReducedMotion } from "framer-motion";

export function GlowBackground() {
  const reduce = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-bg" />
      {!reduce && (
        <motion.div
          className="absolute -left-[20%] top-[-25%] h-[55vh] w-[55vh] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, #0078d4 0%, rgba(0,120,212,0.15) 45%, transparent 70%)",
            filter: "blur(2px)",
            opacity: "var(--glow-primary-opacity)",
          }}
          animate={{ x: [0, 24, 0], y: [0, 18, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      {!reduce && (
        <motion.div
          className="absolute -right-[15%] bottom-[-20%] h-[50vh] w-[50vh] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, #38bdf8 0%, rgba(56,189,248,0.12) 50%, transparent 72%)",
            filter: "blur(2px)",
            opacity: "var(--glow-secondary-opacity)",
          }}
          animate={{ x: [0, -20, 0], y: [0, -14, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "100% 48px",
        }}
      />
    </div>
  );
}
