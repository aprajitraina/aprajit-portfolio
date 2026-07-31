import { useEffect, useState } from "react";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isCoarsePointer(): boolean {
  return window.matchMedia("(pointer: coarse)").matches;
}

function isFinePointer(): boolean {
  return window.matchMedia("(pointer: fine)").matches;
}

function isLikelyLowPerformance(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number };
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return true;
  if (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency < 4) return true;
  return false;
}

export function useCursorEnabled(): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const evaluate = () => {
      const on =
        isFinePointer() &&
        !isCoarsePointer() &&
        !prefersReducedMotion() &&
        !isLikelyLowPerformance() &&
        window.innerWidth >= 1024;

      setEnabled(on);
      document.documentElement.classList.toggle("custom-cursor-enabled", on);
    };

    evaluate();

    const queries = [
      "(prefers-reduced-motion: reduce)",
      "(pointer: coarse)",
      "(pointer: fine)",
    ].map((q) => window.matchMedia(q));

    queries.forEach((mq) => mq.addEventListener("change", evaluate));
    window.addEventListener("resize", evaluate, { passive: true });

    return () => {
      queries.forEach((mq) => mq.removeEventListener("change", evaluate));
      window.removeEventListener("resize", evaluate);
      document.documentElement.classList.remove("custom-cursor-enabled");
    };
  }, []);

  return enabled;
}
