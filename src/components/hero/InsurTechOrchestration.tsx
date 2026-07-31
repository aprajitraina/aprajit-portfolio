import { motion, useReducedMotion } from "framer-motion";
import { Building2, ClipboardList, Database, FileText, Users } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { INTEGRATED_CARRIERS } from "../../data/carriers";
import { CarrierAdapterLayer } from "./CarrierAdapterLayer";

const STEPS = [
  { id: "customer", label: "Customer", icon: Users },
  { id: "quote", label: "Quote Engine", icon: FileText },
  { id: "proposal", label: "Proposal Service", icon: ClipboardList },
  { id: "policy", label: "Policy Issuance", icon: Building2 },
] as const;

type FlowHighlight = "customer" | "quote" | "adapter" | "carrier" | "proposal" | "policy";

const FLOW_SEQUENCE: readonly FlowHighlight[] = [
  "customer",
  "quote",
  "adapter",
  "carrier",
  "proposal",
  "policy",
] as const;

function FlowConnector({
  index,
  reduced,
  packetActive,
}: {
  index: number;
  reduced: boolean | null;
  packetActive: boolean;
}) {
  return (
    <div className="relative flex h-7 justify-center">
      <div
        className={`absolute top-0 bottom-0 w-px transition-colors duration-300 ${
          packetActive
            ? "bg-gradient-to-b from-primary/70 via-primary to-primary/70"
            : "bg-gradient-to-b from-border via-primary/50 to-border"
        }`}
      />
      {!reduced && (
        <>
          <motion.span
            className="absolute top-0 h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(14,165,233,0.55)]"
            animate={{ y: [0, 22, 0], opacity: [0.35, 1, 0.35] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.28,
            }}
          />
          {packetActive && (
            <motion.span
              layoutId="topology-flow-packet"
              className="absolute top-1/2 z-10 h-2 w-2 -translate-y-1/2 rounded-full bg-secondary shadow-[0_0_12px_rgba(56,189,248,0.85)] ring-2 ring-primary/30"
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            />
          )}
        </>
      )}
    </div>
  );
}

function StepNode({
  stepId,
  label,
  icon: Icon,
  delay,
  reduced,
  active,
}: {
  stepId: string;
  label: string;
  icon: typeof Users;
  delay: number;
  reduced: boolean | null;
  active: boolean;
}) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`technical-node flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left shadow-sm transition-[border-color,box-shadow] duration-300 ${
        active
          ? "border-primary/45 ring-1 ring-primary/30 shadow-[0_0_18px_rgba(14,165,233,0.1)]"
          : "border-border/80"
      }`}
      data-step={stepId}
    >
      <div
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-300 ${
          active ? "bg-primary/25 text-sky-300" : "bg-primary/15 text-primary"
        }`}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden />
      </div>
      <span className="font-mono text-[11px] font-medium leading-tight text-foreground sm:text-[12px]">{label}</span>
    </motion.div>
  );
}

function connectorPacketActive(
  connectorIndex: number,
  flowHighlight: FlowHighlight | null,
): boolean {
  if (!flowHighlight) return false;
  switch (flowHighlight) {
    case "customer":
      return connectorIndex === 0;
    case "quote":
      return connectorIndex === 1;
    case "adapter":
    case "carrier":
      return connectorIndex === 2;
    case "proposal":
      return connectorIndex === 3;
    case "policy":
      return connectorIndex === 4;
    default:
      return false;
  }
}

function stepActive(stepId: string, flowHighlight: FlowHighlight | null): boolean {
  if (!flowHighlight) return false;
  return flowHighlight === stepId;
}

export function InsurTechOrchestration() {
  const reduced = useReducedMotion();
  const [hoveredCarrierId, setHoveredCarrierId] = useState<string | null>(null);
  const [flowHighlight, setFlowHighlight] = useState<FlowHighlight | null>(null);
  const flowTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearFlowTimer = useCallback(() => {
    if (flowTimerRef.current) {
      clearInterval(flowTimerRef.current);
      flowTimerRef.current = null;
    }
  }, []);

  const runIntegrationFlow = useCallback(
    (carrierId: string) => {
      if (reduced) return;
      clearFlowTimer();
      setHoveredCarrierId(carrierId);
      let i = 0;
      setFlowHighlight(FLOW_SEQUENCE[0]);
      flowTimerRef.current = setInterval(() => {
        i += 1;
        if (i < FLOW_SEQUENCE.length) {
          setFlowHighlight(FLOW_SEQUENCE[i]);
        } else {
          clearFlowTimer();
        }
      }, 400);
    },
    [reduced, clearFlowTimer],
  );

  const onCarrierHover = useCallback(
    (carrierId: string | null) => {
      if (!carrierId) {
        clearFlowTimer();
        setHoveredCarrierId(null);
        setFlowHighlight(null);
        return;
      }
      const exists = INTEGRATED_CARRIERS.some((c) => c.id === carrierId);
      if (exists) runIntegrationFlow(carrierId);
    },
    [runIntegrationFlow, clearFlowTimer],
  );

  useEffect(() => () => clearFlowTimer(), [clearFlowTimer]);

  const adapterFlowActive =
    flowHighlight === "adapter" || flowHighlight === "carrier" || Boolean(hoveredCarrierId);

  return (
    <div
      className="technical-panel relative overflow-hidden rounded-xl p-3.5 shadow-[var(--shadow-panel)] ring-1 ring-primary/10 sm:p-4"
      aria-label="InsurTech quote-to-policy data flow"
    >
      <div className="pointer-events-none absolute -right-12 top-0 h-36 w-36 rounded-full bg-primary/[0.06] blur-3xl" />
      <div className="relative">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">Live topology</p>
            <p className="font-display text-xs font-semibold text-foreground">Quote → policy path</p>
          </div>
          <span className="rounded-full border border-primary/30 bg-primary/10 px-1.5 py-0.5 font-mono text-[9px] text-primary">
            InsurTech
          </span>
        </div>

        <div className="space-y-0">
          <StepNode
            stepId={STEPS[0].id}
            label={STEPS[0].label}
            icon={STEPS[0].icon}
            delay={0}
            reduced={reduced}
            active={stepActive(STEPS[0].id, flowHighlight)}
          />
          <FlowConnector
            index={0}
            reduced={reduced}
            packetActive={connectorPacketActive(0, flowHighlight)}
          />

          <StepNode
            stepId={STEPS[1].id}
            label={STEPS[1].label}
            icon={STEPS[1].icon}
            delay={0.06}
            reduced={reduced}
            active={stepActive(STEPS[1].id, flowHighlight)}
          />
          <FlowConnector
            index={1}
            reduced={reduced}
            packetActive={connectorPacketActive(1, flowHighlight)}
          />

          <CarrierAdapterLayer
            reduced={reduced}
            hoveredCarrierId={hoveredCarrierId}
            isFlowActive={adapterFlowActive}
            onCarrierHover={onCarrierHover}
          />
          <FlowConnector
            index={2}
            reduced={reduced}
            packetActive={connectorPacketActive(2, flowHighlight)}
          />

          <StepNode
            stepId={STEPS[2].id}
            label={STEPS[2].label}
            icon={STEPS[2].icon}
            delay={0.18}
            reduced={reduced}
            active={stepActive(STEPS[2].id, flowHighlight)}
          />
          <FlowConnector
            index={3}
            reduced={reduced}
            packetActive={connectorPacketActive(3, flowHighlight)}
          />
          <StepNode
            stepId={STEPS[3].id}
            label={STEPS[3].label}
            icon={STEPS[3].icon}
            delay={0.22}
            reduced={reduced}
            active={stepActive(STEPS[3].id, flowHighlight)}
          />
          <FlowConnector
            index={4}
            reduced={reduced}
            packetActive={connectorPacketActive(4, flowHighlight)}
          />
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.28 }}
            className="technical-node flex items-center gap-2 rounded-lg border border-border/80 px-2.5 py-2 shadow-sm sm:px-3"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
              <Database className="h-3.5 w-3.5" aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] font-semibold leading-tight text-foreground sm:text-[12px]">
                MySQL / Redis
              </p>
              <p className="mt-0.5 text-[9px] leading-snug text-muted sm:text-[10px]">
                OLTP persistence and cache-backed hot paths
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
