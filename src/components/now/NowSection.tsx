import { motion, useReducedMotion } from "framer-motion";
import { NOW_ITEMS } from "../../data/site";
import { DashboardSection } from "../layout/DashboardSection";

export function NowSection() {
  const reduced = useReducedMotion();

  return (
    <DashboardSection id="now" className="py-20 sm:py-24">
      <div className="w-full">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">Beyond the code</p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Now
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            A concise snapshot of what I am actively building, learning, and steering toward.
          </p>
        </motion.div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {NOW_ITEMS.map((row, i) => (
            <motion.li
              key={row.label}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.38, delay: reduced ? 0 : i * 0.05 }}
              className="glass-card flex flex-col rounded-xl p-4 sm:p-5"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{row.label}</p>
              <p className="mt-2 font-display text-base font-semibold text-foreground">{row.value}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{row.hint}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </DashboardSection>
  );
}
