import type { Metadata } from "next";

/**
 * Saytning asosiy (kanonik) manzili. Apex (ustozimnurim.uz) www'ga 308 bilan
 * yo‘naltiriladi, shuning uchun kanonik manzil har doim www bo‘ladi —
 * NEXT_PUBLIC_SITE_URL apex'ga qo‘yilgan bo‘lsa ham.
 */
function kanonikManzil(): string {
  const xom = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ustozimnurim.uz").replace(/\/+$/, "");
  return xom.replace(/^https?:\/\/ustozimnurim\.uz$/, "https://www.ustozimnurim.uz");
}

export const SITE_URL = kanonikManzil();
export const SAYT_NOMI = "UstozimNurim";

/** Sahifaning to‘liq manzili (`/kurslar` → `https://www.ustozimnurim.uz/kurslar`). */
export const toliqManzil = (yol: string) => `${SITE_URL}${yol === "/" ? "" : yol}`;

/**
 * Sayt bo‘yicha umumiy ulashish rasmi (`app/opengraph-image.tsx`). Sahifa o‘z
 * openGraph obyektini berganda fayl asosidagi rasm meros qolmaydi, shuning uchun
 * uni bu yerda aniq ko‘rsatamiz.
 */
const ULASHISH_RASMI = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "UstozimNurim — Bilim sari birga",
};

/**
 * Ochiq sahifa uchun metadata: sarlavha, tavsif, kanonik manzil, Open Graph va Twitter.
 * Ulashish rasmi — `app/opengraph-image.tsx`.
 */
export function sahifaMeta({
  sarlavha,
  tavsif,
  yol,
}: {
  sarlavha: string;
  tavsif: string;
  yol: string;
}): Metadata {
  const url = toliqManzil(yol);
  return {
    title: sarlavha,
    description: tavsif,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "uz_UZ",
      siteName: SAYT_NOMI,
      url,
      title: `${sarlavha} | ${SAYT_NOMI}`,
      description: tavsif,
      images: [ULASHISH_RASMI],
    },
    twitter: {
      card: "summary_large_image",
      title: `${sarlavha} | ${SAYT_NOMI}`,
      description: tavsif,
      images: [ULASHISH_RASMI.url],
    },
  };
}
