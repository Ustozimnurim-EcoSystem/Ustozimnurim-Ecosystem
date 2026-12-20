import type { MetadataRoute } from "next";
// lastModified ataylab qo‘yilmagan: ma’lumotlarda haqiqiy yangilanish sanasi yo‘q,
// har so‘rovda "hozir" ko‘rsatish esa qidiruv tizimlarini chalg‘itadi.
import { kurslarRoyxati } from "@/lib/data/kurslar";
import { tadbirlarRoyxati } from "@/lib/data/tadbirlar";
import { yonalishlarRoyxati } from "@/lib/data/yonalishlar";

import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sahifalar = [
    "",
    "/kurslar",
    "/yonalishlar",
    "/hamjamiyat",
    "/tadbirlar",
    "/lahzalar",
    "/notlar",
    "/biz-haqimizda",
  ].map((yol) => ({
    url: `${SITE_URL}${yol}`,
    changeFrequency: "weekly" as const,
    priority: yol === "" ? 1 : 0.8,
  }));

  const yonalishlar = (await yonalishlarRoyxati()).map((y) => ({
    url: `${SITE_URL}/yonalishlar/${y.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const kurslar = (await kurslarRoyxati()).map((k) => ({
    url: `${SITE_URL}/kurslar/${k.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const tadbirlar = (await tadbirlarRoyxati()).map((t) => ({
    url: `${SITE_URL}/tadbirlar/${t.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...sahifalar, ...yonalishlar, ...kurslar, ...tadbirlar];
}
