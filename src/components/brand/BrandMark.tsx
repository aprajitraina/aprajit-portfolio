import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

const BRAND_CYAN = "#00C8FF";
const BRAND_BLUE = "#3B82F6";
const GLOW_SOFT = "0 0 20px rgba(0,200,255,0.25)";

function MarkGraphic({
  strokeWidth,
  gradientId,
}: {
  strokeWidth: number;
  gradientId: string;
}) {
  const fillUrl = `url(#${gradientId})`;
  return (
    <>
      <g fill="none" stroke={fillUrl} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 50 12 L 22 88 M 50 12 L 78 88 M 32 58 L 68 58"
          strokeWidth={strokeWidth}
          vectorEffect="non-scaling-stroke"
        />
      </g>
      <g fill={fillUrl}>
        <circle cx="50" cy="12" r={strokeWidth * 0.5} />
        <circle cx="22" cy="88" r={strokeWidth * 0.42} />
        <circle cx="78" cy="88" r={strokeWidth * 0.42} />
      </g>
    </>
  );
}

type BaseProps = {
  className?: string;
  title?: string;
};

export function BrandMarkNav({ className = "", title = "Aprajit Shandilya — brand mark" }: BaseProps) {
  const reduced = useReducedMotion();
  const raw = useId();
  const uid = raw.replace(/:/g, "");
  const gid = `${uid}-nav-grad`;

  return (
    <motion.span
      className={`relative inline-flex shrink-0 select-none ${className}`}
      style={{ filter: `drop-shadow(${GLOW_SOFT})` }}
      whileHover={reduced ? undefined : { scale: 1.04 }}
      transition={{ type: "spring", stiffness: 520, damping: 28 }}
    >
      <svg
        viewBox="0 0 100 100"
        className="h-9 w-9 transition-[filter] duration-300 ease-out group-hover:drop-shadow-[0_0_28px_rgba(0,200,255,0.38)] sm:h-10 sm:w-10"
        role="img"
        aria-hidden
      >
        <title>{title}</title>
        <defs>
          <linearGradient id={gid} x1="50" y1="8" x2="50" y2="96" gradientUnits="userSpaceOnUse">
            <stop stopColor={BRAND_CYAN} />
            <stop offset="1" stopColor={BRAND_BLUE} />
          </linearGradient>
        </defs>
        <MarkGraphic strokeWidth={7} gradientId={gid} />
      </svg>
    </motion.span>
  );
}

export function BrandMarkHero({ className = "", title = "Aprajit Shandilya — brand mark" }: BaseProps) {
  const reduced = useReducedMotion();
  const raw = useId();
  const uid = raw.replace(/:/g, "");
  const gid = `${uid}-hero-grad`;

  return (
    <motion.div
      className={`relative inline-flex ${className}`}
      animate={reduced ? undefined : { scale: [1, 1.012, 1] }}
      transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      style={{
        filter: `drop-shadow(${GLOW_SOFT}) drop-shadow(0 0 36px rgba(59,130,246,0.12))`,
      }}
    >
      <svg viewBox="0 0 100 100" className="h-[5.25rem] w-[5.25rem] sm:h-24 sm:w-24" role="img" aria-hidden>
        <title>{title}</title>
        <defs>
          <linearGradient id={gid} x1="50" y1="4" x2="50" y2="98" gradientUnits="userSpaceOnUse">
            <stop stopColor={BRAND_CYAN}>
              {!reduced && (
                <animate
                  attributeName="stop-color"
                  values={`${BRAND_CYAN};#38bdf8;${BRAND_CYAN}`}
                  dur="10s"
                  repeatCount="indefinite"
                />
              )}
            </stop>
            <stop offset="1" stopColor={BRAND_BLUE}>
              {!reduced && (
                <animate
                  attributeName="stop-color"
                  values={`${BRAND_BLUE};#60a5fa;${BRAND_BLUE}`}
                  dur="12s"
                  repeatCount="indefinite"
                />
              )}
            </stop>
          </linearGradient>
        </defs>
        <MarkGraphic strokeWidth={6.5} gradientId={gid} />
      </svg>
    </motion.div>
  );
}

/** Compact mark for footer / boot — no motion */
export function BrandMarkCompact({
  className = "",
  sizeClass = "h-8 w-8",
  title = "Aprajit Shandilya — brand mark",
}: BaseProps & { sizeClass?: string }) {
  const raw = useId();
  const uid = raw.replace(/:/g, "");
  const gid = `${uid}-c-grad`;

  return (
    <span className={`inline-flex shrink-0 ${className}`} style={{ filter: `drop-shadow(${GLOW_SOFT})` }}>
      <svg viewBox="0 0 100 100" className={sizeClass} role="img" aria-hidden>
        <title>{title}</title>
        <defs>
          <linearGradient id={gid} x1="50" y1="8" x2="50" y2="96" gradientUnits="userSpaceOnUse">
            <stop stopColor={BRAND_CYAN} />
            <stop offset="1" stopColor={BRAND_BLUE} />
          </linearGradient>
        </defs>
        <MarkGraphic strokeWidth={7} gradientId={gid} />
      </svg>
    </span>
  );
}
