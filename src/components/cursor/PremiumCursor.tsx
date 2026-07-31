import {
  motion,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCursorEnabled } from "../../hooks/useCursorEnabled";

type CursorVariant = "default" | "button" | "link" | "card" | "node" | "logo" | "text" | "hidden";

/** Shine only on primary cards — not every glass-surface chip */
const SHINE_SELECTOR = ".glass-card:not(.intelligence-panel), .glass-nav, .glass-metric";

const RING_SPRING = { stiffness: 420, damping: 32, mass: 0.35 };
const DOT_SPRING = { stiffness: 900, damping: 42, mass: 0.15 };

function resolveVariant(target: Element | null): { variant: CursorVariant; el: Element | null } {
  if (!target) return { variant: "default", el: null };

  const tagged = target.closest("[data-cursor]") as HTMLElement | null;
  if (tagged) {
    const t = tagged.dataset.cursor as CursorVariant | undefined;
    if (t === "hidden") return { variant: "hidden", el: tagged };
    if (t === "text") return { variant: "text", el: tagged };
  }

  if (target.closest("input, textarea, select, [contenteditable='true']")) {
    return { variant: "hidden", el: null };
  }

  if (target.closest(".carrier-logo-capsule")) {
    return { variant: "logo", el: target.closest(".carrier-logo-capsule") };
  }
  if (target.closest("button, .btn-liquid-primary, .btn-liquid-secondary, [role='button']")) {
    return {
      variant: "button",
      el: target.closest("button, .btn-liquid-primary, .btn-liquid-secondary, [role='button']"),
    };
  }
  if (target.closest("a[href]")) {
    return { variant: "link", el: target.closest("a[href]") };
  }
  if (target.closest(".technical-node")) {
    return { variant: "node", el: target.closest(".technical-node") };
  }
  if (target.closest(".glass-card, .glass-metric, .intelligence-panel, .glass-surface")) {
    return {
      variant: "card",
      el: target.closest(".glass-card, .glass-metric, .intelligence-panel, .glass-surface"),
    };
  }

  return { variant: "default", el: null };
}

function clearShine(el: HTMLElement | null) {
  if (!el) return;
  el.style.removeProperty("--cursor-shine-opacity");
  el.classList.remove("cursor-shine-active", "cursor-node-glow", "cursor-logo-spotlight");
}

function applyShine(el: HTMLElement, clientX: number, clientY: number) {
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  el.style.setProperty("--cursor-shine-x", `${((clientX - rect.left) / rect.width) * 100}%`);
  el.style.setProperty("--cursor-shine-y", `${((clientY - rect.top) / rect.height) * 100}%`);
  el.style.setProperty("--cursor-shine-opacity", "1");
  el.classList.add("cursor-shine-active");
}

function applyLogoSpotlight(el: HTMLElement, clientX: number, clientY: number) {
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  el.style.setProperty("--logo-spot-x", `${((clientX - rect.left) / rect.width) * 100}%`);
  el.style.setProperty("--logo-spot-y", `${((clientY - rect.top) / rect.height) * 100}%`);
  el.classList.add("cursor-logo-spotlight");
}

function ringSize(variant: CursorVariant): { w: number; h: number } {
  switch (variant) {
    case "button":
      return { w: 36, h: 36 };
    case "link":
      return { w: 52, h: 24 };
    case "card":
      return { w: 34, h: 34 };
    case "node":
      return { w: 32, h: 32 };
    case "logo":
      return { w: 38, h: 38 };
    case "text":
      return { w: 3, h: 22 };
    default:
      return { w: 28, h: 28 };
  }
}

function CursorRing({
  variant,
  pressed,
  scrollScaleY,
  visible,
  ringX,
  ringY,
}: {
  variant: CursorVariant;
  pressed: boolean;
  scrollScaleY: MotionValue<number>;
  visible: boolean;
  ringX: MotionValue<number>;
  ringY: MotionValue<number>;
}) {
  const { w, h } = ringSize(variant);
  const isLink = variant === "link";
  const isText = variant === "text";

  return (
    <motion.div
      className={`premium-cursor-ring pointer-events-none fixed left-0 top-0 z-[9999] ${
        isText ? "premium-cursor-ring--text" : ""
      } ${variant === "button" ? "premium-cursor-ring--button" : ""} ${
        variant === "card" || variant === "logo" ? "premium-cursor-ring--glow" : ""
      }`}
      style={{
        x: ringX,
        y: ringY,
        translateX: "-50%",
        translateY: "-50%",
        scaleY: scrollScaleY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        width: w,
        height: h,
        scale: pressed ? 0.82 : 1,
        borderRadius: isLink ? 9999 : isText ? 2 : 9999,
      }}
      transition={{
        type: "spring",
        stiffness: 520,
        damping: 34,
        mass: 0.35,
        opacity: { duration: 0.15 },
      }}
    >
      {isLink && (
        <ArrowUpRight
          className="absolute right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 text-primary/90"
          aria-hidden
        />
      )}
    </motion.div>
  );
}

function CursorDot({
  visible,
  dotX,
  dotY,
  variant,
}: {
  visible: boolean;
  dotX: MotionValue<number>;
  dotY: MotionValue<number>;
  variant: CursorVariant;
}) {
  return (
    <motion.div
      className="premium-cursor-dot pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{
        x: dotX,
        y: dotY,
        translateX: "-50%",
        translateY: "-50%",
        opacity: variant === "text" || !visible ? 0 : 0.85,
      }}
    />
  );
}

export function PremiumCursor() {
  const enabled = useCursorEnabled();
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const scrollScaleY = useMotionValue(1);
  const ringX = useSpring(mouseX, RING_SPRING);
  const ringY = useSpring(mouseY, RING_SPRING);
  const dotX = useSpring(mouseX, DOT_SPRING);
  const dotY = useSpring(mouseY, DOT_SPRING);

  const variantRef = useRef<CursorVariant>("default");
  const visibleRef = useRef(false);
  const shineElRef = useRef<HTMLElement | null>(null);
  const nodeGlowRef = useRef<HTMLElement | null>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);
  const pendingRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;

    const setVariantIfChanged = (v: CursorVariant) => {
      if (variantRef.current === v) return;
      variantRef.current = v;
      setVariant(v);
    };

    const setVisibleIfChanged = (v: boolean) => {
      if (visibleRef.current === v) return;
      visibleRef.current = v;
      setVisible(v);
    };

    const processFrame = () => {
      const { x: clientX, y: clientY } = pendingRef.current;
      const target = document.elementFromPoint(clientX, clientY);
      const { variant: v, el } = resolveVariant(target);

      let mx = clientX;
      let my = clientY;

      if (v === "button" && el instanceof HTMLElement) {
        const rect = el.getBoundingClientRect();
        mx += (rect.left + rect.width / 2 - clientX) * 0.12;
        my += (rect.top + rect.height / 2 - clientY) * 0.12;
      }

      mouseX.set(mx);
      mouseY.set(my);
      setVariantIfChanged(v);
      setVisibleIfChanged(v !== "hidden");

      const shineTarget = target?.closest(SHINE_SELECTOR) as HTMLElement | null;
      if (shineElRef.current !== shineTarget) {
        clearShine(shineElRef.current);
        shineElRef.current = shineTarget;
      }
      if (shineTarget) applyShine(shineTarget, clientX, clientY);

      if (v === "node" && el instanceof HTMLElement) {
        if (nodeGlowRef.current !== el) {
          nodeGlowRef.current?.classList.remove("cursor-node-glow");
          nodeGlowRef.current = el;
          el.classList.add("cursor-node-glow");
        }
      } else if (nodeGlowRef.current) {
        nodeGlowRef.current.classList.remove("cursor-node-glow");
        nodeGlowRef.current = null;
      }

      if (v === "logo" && el instanceof HTMLElement) {
        applyLogoSpotlight(el, clientX, clientY);
      }
    };

    const onMove = (e: MouseEvent) => {
      pendingRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        processFrame();
      });
    };

    const onLeave = () => {
      setVisibleIfChanged(false);
      clearShine(shineElRef.current);
      shineElRef.current = null;
      nodeGlowRef.current?.classList.remove("cursor-node-glow");
      nodeGlowRef.current = null;
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const onScroll = () => {
      scrollScaleY.set(0.9);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => scrollScaleY.set(1), 140);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      clearShine(shineElRef.current);
      nodeGlowRef.current?.classList.remove("cursor-node-glow");
    };
  }, [enabled, mouseX, mouseY, scrollScaleY]);

  if (!enabled) return null;

  return (
    <>
      <CursorRing
        variant={variant}
        pressed={pressed}
        scrollScaleY={scrollScaleY}
        visible={visible}
        ringX={ringX}
        ringY={ringY}
      />
      <CursorDot visible={visible} dotX={dotX} dotY={dotY} variant={variant} />
    </>
  );
}
