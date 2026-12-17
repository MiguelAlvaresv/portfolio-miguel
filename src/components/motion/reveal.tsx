"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { motionEase, resolveDuration } from "@/lib/motion/presets";

export function Reveal({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const duration = resolveDuration("reveal", reducedMotion === true) / 1000;

  if (reducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, ease: motionEase.enter }}
    >
      {children}
    </motion.div>
  );
}
