"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import {
  motionDistance,
  motionEase,
  resolveDuration,
} from "@/lib/motion/presets";

export function ScrollReveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();
  const duration = resolveDuration("reveal", reducedMotion === true) / 1000;

  if (reducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: motionDistance.reveal }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration,
        delay,
        ease: motionEase.enter,
      }}
    >
      {children}
    </motion.div>
  );
}
