/** Shared smooth easing & spring feel for UI interactions */
export const smoothEase = [0.22, 1, 0.36, 1] as const;

export const smoothEaseCss = "cubic-bezier(0.22, 1, 0.36, 1)";

export const cursorRingLerp = 0.08;
export const cursorDotLerp = 0.28;

/** Mobile touch — extra soft follow */
export const touchRingLerp = 0.055;
export const touchRingSizeLerp = 0.08;
export const touchFadeLerp = 0.06;

export const touchTrailFadeMs = 1100;
export const touchTrailLength = 16;

export const cursorTrailFadeMs = 880;
export const cursorTrailLength = 30;

export const interactionSpring = {
  type: "spring" as const,
  stiffness: 180,
  damping: 26,
  mass: 0.85,
};

export const interactionSpringSoft = {
  type: "spring" as const,
  stiffness: 140,
  damping: 24,
  mass: 0.9,
};

export const tiltSpring = {
  stiffness: 120,
  damping: 22,
  mass: 1,
};

export const tiltSpringSoft = {
  stiffness: 90,
  damping: 20,
  mass: 1.1,
};
