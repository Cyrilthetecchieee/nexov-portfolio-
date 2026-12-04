/**
 * Central Motion & Interaction Configuration
 * Engineered Luxury motion tokens — animate transform and opacity only.
 */
export const NEXOV_MOTION_CONFIG = {
  smoothScroll: true,
  grain: true,
  scrollProgress: true,
  viewTransitions: true,
} as const;

export const MOTION_EASE = {
  entrance: 'expo.out',
  transition: 'power3.inOut',
  ambient: 'sine.inOut',
} as const;

export const MOTION_DURATION = {
  micro: 0.25,
  element: 0.85,
  section: 1.35,
  stagger: 0.075,
} as const;
