"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export function Trajectory() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!path || reduce) {
      return;
    }

    const tween = gsap.fromTo(
      path,
      { strokeDashoffset: 320 },
      { strokeDashoffset: 0, duration: 1.5, ease: "power2.out" },
    );

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 80"
      className="text-accent-brand h-20 w-full max-w-md"
    >
      <path
        ref={pathRef}
        d="M8 60 C 80 60, 100 16, 160 16 S 240 60, 312 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="320"
        strokeDashoffset="0"
      />
    </svg>
  );
}
