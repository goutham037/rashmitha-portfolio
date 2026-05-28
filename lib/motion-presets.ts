export const smoothEase = [0.19, 1, 0.22, 1] as const;

export const springEase = [0.22, 0.68, 0, 1.2] as const;

export const perspective = 1200;

export const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1 },
};

export const slideFromLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
};

export const slideFromRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
};

/** Subtle 3D entrance — rotateX + depth */
export const rise3D = {
  hidden: { opacity: 0, y: 32, rotateX: 14, z: -48 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    z: 0,
  },
};

export const flipIn3D = {
  hidden: { opacity: 0, rotateY: -18, x: -12, scale: 0.96 },
  visible: {
    opacity: 1,
    rotateY: 0,
    x: 0,
    scale: 1,
  },
};

export const pop3D = {
  hidden: { opacity: 0, scale: 0.88, rotateX: 10, z: -24 },
  visible: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    z: 0,
  },
};

/** Cinematic fall from above — hero load */
export const dropFromTop = {
  hidden: {
    opacity: 0,
    y: "-110%",
    rotateX: -28,
    scale: 1.02,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    filter: "blur(0px)",
  },
};

export const dropFromTopHeavy = {
  hidden: {
    opacity: 0,
    y: "-140%",
    rotateX: -38,
    scale: 1.06,
    filter: "blur(14px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    filter: "blur(0px)",
  },
};

export const dropFromTopLight = {
  hidden: {
    opacity: 0,
    y: "-70%",
    rotateX: -12,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
  },
};

/** Rise through water — hero after rain intro */
export const surfaceRise = {
  hidden: { opacity: 0, y: 52, filter: "blur(10px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const surfaceRiseHeavy = {
  hidden: { opacity: 0, y: 64, scale: 0.98, filter: "blur(14px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

export const surfaceRiseLight = {
  hidden: { opacity: 0, y: 36, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const waterSpring = {
  type: "spring" as const,
  stiffness: 120,
  damping: 24,
  mass: 0.9,
};

export const waterSpringSoft = {
  type: "spring" as const,
  stiffness: 100,
  damping: 22,
  mass: 0.95,
};

export const heroWaterStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.18,
    },
  },
};

export const heroDropSpring = {
  type: "spring" as const,
  stiffness: 52,
  damping: 13,
  mass: 1.15,
};

export const heroDropSpringSoft = {
  type: "spring" as const,
  stiffness: 48,
  damping: 14,
  mass: 1.2,
};

export const heroDropStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

export const staggerContainerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

export const defaultTransition = {
  duration: 0.85,
  ease: smoothEase,
};

export const transition3D = {
  duration: 0.9,
  ease: smoothEase,
};

export const viewportOnce = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -60px 0px",
} as const;
