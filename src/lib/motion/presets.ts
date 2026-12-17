export const motionDuration = {
  instant: 0,
  fast: 150,
  normal: 250,
  slow: 450,
  reveal: 600,
  page: 900,
  cinematic: 1500,
} as const;

export const motionEase = {
  linear: "linear",
  standard: [0.4, 0, 0.2, 1],
  enter: [0.16, 1, 0.3, 1],
  exit: [0.4, 0, 1, 1],
  expressive: [0.22, 1, 0.36, 1],
} as const;

export const motionDistance = {
  stagger: 60,
  reveal: 24,
} as const;

export type MotionDurationToken = keyof typeof motionDuration;

export function resolveDuration(
  token: MotionDurationToken,
  reducedMotion: boolean,
): number {
  if (reducedMotion) {
    return 0;
  }
  return motionDuration[token];
}
