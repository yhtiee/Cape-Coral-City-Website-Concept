"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "@/lib/utils";

/** A number that rolls up or down when it changes. */
export function Rolling({ value, prefix = "", className }: { value: number; prefix?: string; className?: string }) {
  const [[last, way], setLast] = useState([value, 1]);
  if (last !== value) setLast([value, value > last ? 1 : -1]);

  return (
    <span className={cn("relative inline-flex overflow-hidden", className)}>
      <span className="sr-only">{prefix}{value}</span>
      <AnimatePresence mode="popLayout" initial={false} custom={way}>
        <motion.span
          key={value}
          aria-hidden
          custom={way}
          variants={{ from: (w: number) => ({ y: `${w * 100}%` }), at: { y: 0 }, to: (w: number) => ({ y: `${w * -100}%` }) }}
          initial="from"
          animate="at"
          exit="to"
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="block"
        >
          {prefix}{value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Minutes tick, never seconds. Renders nothing until the browser knows the time. */
export function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return now;
}
