/**
 * Uchta tajriba: kompyuter (pin va gorizontal sahnalar), telefon (pin yo‘q, yengil harakat)
 * va «harakatni kamaytirish» (animatsiya yo‘q, hamma narsa joyida ko‘rinadi).
 */
export const MEDIA = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;

export type Sharoit = { desktop: boolean; mobile: boolean; reduce: boolean };

/** Skrollga bog‘langan sahnalarda playhead yetib olish vaqti (soniya). */
export const SCRUB = 0.7;
