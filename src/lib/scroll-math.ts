/** Clamped, smoothed 0..1 interpolation between two edges. */
export function smoothstep(edge0: number, edge1: number, value: number): number {
  if (edge0 === edge1) return value < edge0 ? 0 : 1;
  const t = Math.min(Math.max((value - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
}

/**
 * Maps a scroll progress value to an opacity/reveal amount (0..1) given four
 * keyframe stops: [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd].
 * When fadeOutStart === fadeOutEnd, the block simply stays revealed after fade-in.
 */
export function mapRevealKeyframes(
  progress: number,
  [inStart, inEnd, outStart, outEnd]: [number, number, number, number]
): number {
  const fadeIn = smoothstep(inStart, inEnd, progress);
  if (outStart >= outEnd) return fadeIn;
  const fadeOut = 1 - smoothstep(outStart, outEnd, progress);
  return Math.min(fadeIn, fadeOut);
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}
