export const VIZHI_COLORS = {
  bgPrimary: '#18171B',
  bgSecondary: '#29262D',
  accentAmber: '#FF9138',
  accentViolet: '#7864E8',
  textPrimary: '#F4F1EB',
  textMuted: '#A6A3AB',
  borderSubtle: 'rgba(244, 241, 235, 0.12)',
  borderAmber: 'rgba(255, 145, 56, 0.4)',
  borderViolet: 'rgba(120, 100, 232, 0.4)',
} as const;

export const VIZHI_TYPOGRAPHY = {
  display: '"Barlow Condensed", "Arial Narrow", sans-serif',
  body: '"Manrope", system-ui, -apple-system, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace',
} as const;

export const VIZHI_SPACING = {
  sectionY: 'py-24 sm:py-32 lg:py-40',
  containerX: 'px-6 sm:px-10 lg:px-16',
  maxContainer: 'mx-auto w-full max-w-[1380px]',
} as const;

export const VIZHI_MOTION = {
  durationFast: 0.25,
  durationMedium: 0.65,
  durationSlow: 1.0,
  easeEditorial: 'power3.out',
} as const;
