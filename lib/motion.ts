export function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

export const springHover =
  "cubic-bezier(0.22, 0.68, 0, 1.2)" as const;

export const viewTransitionEase =
  "cubic-bezier(0.19, 1, 0.22, 1)" as const;
