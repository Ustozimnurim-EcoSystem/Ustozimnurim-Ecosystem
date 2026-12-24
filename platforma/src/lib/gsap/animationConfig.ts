/** Harakat tili: hamma sahna shu qiymatlardan foydalanadi, tasodifiy raqam yozilmaydi. */
export const EASE = {
  /** Yumshoq to‘xtash: matn va kartalar paydo bo‘lishi. */
  nur: "nur",
  /** Kinematik: sekin boshlanib, keskin joyiga tushadi. Katta sarlavhalar. */
  kino: "kino",
} as const;

export const DUR = {
  tez: 0.45,
  asosiy: 0.9,
  sekin: 1.3,
} as const;

export const STAGGER = {
  harf: 0.028,
  qator: 0.09,
  element: 0.08,
} as const;
