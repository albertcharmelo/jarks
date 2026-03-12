/**
 * JARKS — GSAP animation presets for "Vigilance System" motion design.
 */

export const EASE = {
  smooth: 'power2.out',
  snappy: 'power3.out',
  expo: 'expo.out',
  elastic: 'elastic.out(1, 0.5)',
  bounce: 'bounce.out',
  inOut: 'power2.inOut',
  circ: 'circ.out',
} as const;

/* ── Reveal Presets ── */

export const fadeUp = {
  from: { opacity: 0, y: 60 },
  to: { opacity: 1, y: 0, duration: 0.8, ease: EASE.smooth },
};

export const fadeLeft = {
  from: { opacity: 0, x: -80 },
  to: { opacity: 1, x: 0, duration: 1, ease: EASE.snappy },
};

export const fadeRight = {
  from: { opacity: 0, x: 80 },
  to: { opacity: 1, x: 0, duration: 1, ease: EASE.snappy },
};

export const scaleUp = {
  from: { opacity: 0, scale: 0.85 },
  to: { opacity: 1, scale: 1, duration: 0.8, ease: EASE.expo },
};

/* ── Clip-Path Presets ── */

export const clipRevealUp = {
  from: { clipPath: 'inset(100% 0 0 0)' },
  to: { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: EASE.snappy },
};

export const clipRevealRight = {
  from: { clipPath: 'inset(0 100% 0 0)' },
  to: { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: EASE.snappy },
};

export const clipRevealDown = {
  from: { clipPath: 'inset(0 0 100% 0)' },
  to: { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: EASE.snappy },
};

/* ── Word Reveal ── */

export const wordReveal = {
  from: { opacity: 0, y: 40, rotateX: 10 },
  to: { opacity: 1, y: 0, rotateX: 0, duration: 0.8, ease: EASE.smooth },
  stagger: 0.07,
};

export const lineReveal = {
  from: { opacity: 0, y: 20 },
  to: { opacity: 1, y: 0, duration: 0.6, ease: EASE.smooth },
  stagger: 0.1,
};

/* ── Stagger ── */

export const stagger = {
  fast: { each: 0.08, from: 'start' as const },
  medium: { each: 0.12, from: 'start' as const },
  slow: { each: 0.15, from: 'start' as const },
};

/* ── ScrollTrigger defaults ── */

export const scrollTriggerDefaults = {
  start: 'top 80%',
  end: 'bottom 20%',
  toggleActions: 'play none none none' as const,
};

/* ── Parallax ── */

export const parallax = (intensity: number = 100) => ({
  y: intensity,
  ease: 'none',
  scrollTrigger: {
    scrub: 1,
  },
});
