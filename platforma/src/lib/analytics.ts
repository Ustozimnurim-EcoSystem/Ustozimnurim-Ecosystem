/**
 * Landing hodisalari. Hozir hech qanday analitika xizmati ulanmagan va bu fayl hech narsa yuklamaydi:
 * hodisa faqat sahifada `window.dataLayer` allaqachon mavjud bo‘lsa (ya’ni egasi analitikani o‘zi ulagan
 * bo‘lsa) unga yoziladi. Aks holda chaqiruv jim o‘tadi. Shaxsiy ma’lumot yuborilmaydi.
 */
export type LandingHodisa =
  | "hero_cta_click"
  | "learning_path_select"
  | "section_view"
  | "community_cta_click"
  | "registration_start";
// `registration_complete` landingda emas, ro‘yxatdan o‘tish oqimi tugaganda yuboriladi (hali ulanmagan).

export function track(hodisa: LandingHodisa, tafsilot?: string) {
  if (typeof window === "undefined") return;
  const dl = (window as unknown as { dataLayer?: unknown[] }).dataLayer;
  if (!Array.isArray(dl)) return;
  dl.push({ event: hodisa, ...(tafsilot ? { detail: tafsilot } : {}) });
}
