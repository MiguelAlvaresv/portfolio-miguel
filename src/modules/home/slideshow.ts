export function stepIndex(
  current: number,
  count: number,
  direction: -1 | 1,
): number {
  if (count <= 0) {
    return 0;
  }

  return (current + direction + count) % count;
}

export function canAutoplay(input: {
  count: number;
  reducedMotion: boolean;
  userPaused: boolean;
  visible: boolean;
  interacting: boolean;
}): boolean {
  return (
    input.count > 1 &&
    !input.reducedMotion &&
    !input.userPaused &&
    input.visible &&
    !input.interacting
  );
}

export function showsSlideshowControls(count: number): boolean {
  return count > 1;
}
