import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import {
  CARRIER_COUNT_LABEL,
  carrierLogoUrl,
  INTEGRATED_CARRIERS,
  type Carrier,
} from "../../data/carriers";

const LIVE_STATUS = [
  { label: "Connected", tone: "success" as const },
  { label: "Quote APIs", tone: "primary" as const },
  { label: "Proposal APIs", tone: "primary" as const },
  { label: "Policy Issuance", tone: "primary" as const },
] as const;

type Props = {
  reduced: boolean | null;
  hoveredCarrierId: string | null;
  isFlowActive: boolean;
  onCarrierHover: (carrierId: string | null) => void;
};

function CarrierLogo({
  carrier,
  isActive,
  onHover,
  onLeave,
}: {
  carrier: Carrier;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      title={`${carrier.name} Integration`}
      aria-label={`${carrier.name} integration`}
      data-active={isActive ? "true" : undefined}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      className="carrier-logo-capsule group/logo relative flex h-9 w-[4.75rem] shrink-0 items-center justify-center overflow-hidden rounded-full px-1.5 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1020]"
    >
      <span
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover/logo:opacity-100"
        aria-hidden
      />
      {!imgFailed ? (
        <img
          src={carrierLogoUrl(carrier.domain)}
          alt=""
          className="relative z-[1] max-h-6 max-w-[4rem] object-contain brightness-110 contrast-[1.02] transition-transform duration-300 group-hover/logo:scale-105"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="relative z-[1] font-mono text-[10px] font-semibold tracking-tight text-foreground/90">
          {carrier.short}
        </span>
      )}
    </button>
  );
}

function LogoRail({
  reduced,
  hoveredCarrierId,
  onCarrierHover,
}: {
  reduced: boolean | null;
  hoveredCarrierId: string | null;
  onCarrierHover: (id: string | null) => void;
}) {
  const items = [...INTEGRATED_CARRIERS, ...INTEGRATED_CARRIERS];

  if (reduced) {
    return (
      <div className="carrier-marquee-static py-1">
        {INTEGRATED_CARRIERS.map((c) => (
          <CarrierLogo
            key={c.id}
            carrier={c}
            isActive={hoveredCarrierId === c.id}
            onHover={() => onCarrierHover(c.id)}
            onLeave={() => onCarrierHover(null)}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="carrier-marquee-rail py-1">
      <div className="carrier-marquee-track gap-2 px-0.5">
        {items.map((c, i) => (
          <CarrierLogo
            key={`${c.id}-${i}`}
            carrier={c}
            isActive={hoveredCarrierId === c.id}
            onHover={() => onCarrierHover(c.id)}
            onLeave={() => onCarrierHover(null)}
          />
        ))}
      </div>
    </div>
  );
}

export function CarrierAdapterLayer({
  reduced,
  hoveredCarrierId,
  isFlowActive,
  onCarrierHover,
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const tiltRafRef = useRef<number | null>(null);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduced || !cardRef.current) return;
      const clientX = e.clientX;
      const clientY = e.clientY;
      if (tiltRafRef.current !== null) return;
      tiltRafRef.current = requestAnimationFrame(() => {
        tiltRafRef.current = null;
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const px = (clientX - rect.left) / rect.width - 0.5;
        const py = (clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: px * 4, y: py * -3 });
      });
    },
    [reduced],
  );

  const onPointerLeave = useCallback(() => {
    if (tiltRafRef.current !== null) {
      cancelAnimationFrame(tiltRafRef.current);
      tiltRafRef.current = null;
    }
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={reduced ? false : { opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0, rotateX: tilt.y, rotateY: tilt.x }}
      transition={{
        opacity: { duration: 0.4, delay: 0.12 },
        x: { duration: 0.4, delay: 0.12 },
        rotateX: { type: "spring", stiffness: 280, damping: 28 },
        rotateY: { type: "spring", stiffness: 280, damping: 28 },
      }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ transformPerspective: 900 }}
      className={`technical-node relative overflow-hidden rounded-lg border p-3 transition-[border-color,box-shadow] duration-300 ${
        isFlowActive
          ? "border-primary/50 ring-2 ring-primary/25 shadow-[0_0_28px_rgba(14,165,233,0.12)]"
          : "border-primary/30 ring-1 ring-primary/15"
      }`}
    >
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/[0.1] blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(14,165,233,0.06),transparent_50%)]"
        aria-hidden
      />

      <div className="relative">
        <div className="flex items-start gap-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Layers className="h-3.5 w-3.5" aria-hidden />
          </div>
          <div className="min-w-0">
            <h3 className="font-mono text-[11px] font-semibold leading-tight text-foreground sm:text-[12px]">
              Carrier Adapter Layer
            </h3>
            <p className="mt-0.5 font-mono text-[9px] text-muted sm:text-[10px]">
              {CARRIER_COUNT_LABEL} Insurance Carrier Integrations
            </p>
          </div>
        </div>

        <div className="relative mt-2.5">
          <LogoRail
            reduced={reduced}
            hoveredCarrierId={hoveredCarrierId}
            onCarrierHover={onCarrierHover}
          />
        </div>

        <div className="relative mt-2 flex flex-wrap gap-x-2 gap-y-1 border-t border-border/50 pt-2">
          {LIVE_STATUS.map((s) => (
            <span
              key={s.label}
              className="inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-wide text-muted"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  s.tone === "success"
                    ? "bg-success shadow-[0_0_8px_rgba(34,197,94,0.65)]"
                    : "bg-primary shadow-[0_0_8px_rgba(14,165,233,0.5)]"
                }`}
                aria-hidden
              />
              {s.label}
            </span>
          ))}
        </div>

      </div>
    </motion.div>
  );
}
