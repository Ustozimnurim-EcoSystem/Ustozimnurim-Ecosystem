import type { Metadata } from "next";
import { YorqinLanding } from "@/components/landing/YorqinLanding";
import type { LandingMalumoti } from "@/components/landing/content";
import { kurslarRoyxati } from "@/lib/data/kurslar";
import { platformaStatistikasi } from "@/lib/data/statistika";
import { supabaseSozlangan } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

/**
 * Bosh sahifa: yorug‘, raqamlangan bo‘limli landing.
 * Raqamlar va kurs nomlari faqat bazadan olinadi. Baza ulanmagan yoki son nol bo‘lsa,
 * o‘sha ma’lumot umuman ko‘rsatilmaydi: o‘ylab topilgan statistika yo‘q.
 */
export default async function BoshSahifa() {
  const [kurslar, st] = await Promise.all([kurslarRoyxati(), platformaStatistikasi()]);

  const malumot: LandingMalumoti = {
    bazaBor: supabaseSozlangan && kurslar.length > 0,
    kurslar: kurslar.map((k) => ({
      slug: k.slug,
      nom: k.nom,
      yonalish_slug: k.yonalish_slug,
      darslar_soni: k.darslar_soni,
    })),
    statistika: st
      ? [
          { izoh: "o‘quvchi", son: st.oquvchilar },
          { izoh: "kurs", son: st.kurslar },
          { izoh: "dars", son: st.darslar },
          { izoh: "sertifikat", son: st.sertifikatlar },
        ].filter((s) => s.son > 0)
      : [],
  };

  return <YorqinLanding malumot={malumot} />;
}
