/** Central motion tokens. Durations in seconds (GSAP) – multiply for ms. */
export const EASE = {
  out: 'power3.out',
  expo: 'expo.out',
  inOut: 'power3.inOut',
  expoInOut: 'expo.inOut',
  // cubic-bezier equivalents for Framer Motion / CSS
  bezier: [0.22, 1, 0.36, 1] as const,
  bezierInOut: [0.76, 0, 0.24, 1] as const,
}
export const DUR = { micro: 0.18, hover: 0.26, card: 0.4, reveal: 0.7, hero: 1.0, page: 0.45 }
export const STAGGER = { text: 0.07, items: 0.08 }

export type MotionProfile = 'full' | 'optimized' | 'reduced'
