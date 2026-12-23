"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap/registerPlugins";
import { track, type LandingHodisa } from "@/lib/analytics";

/**
 * Landing atrofidagi yupqa qobiq: plaginlarni ulaydi (import orqali) va joylashuvni
 * o‘zgartiradigan kech hodisalardan keyin ScrollTrigger nuqtalarini qayta hisoblaydi.
 * Har sahna o‘z animatsiyasini useGSAP ichida yaratadi va o‘zi tozalaydi, shuning uchun
 * boshqa sahifaga o‘tilganda eski trigger qolmaydi.
 */
export function GSAPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let tirik = true;
    const yangila = () => tirik && ScrollTrigger.refresh();
    // Shrift almashganda sarlavha balandligi o‘zgaradi.
    document.fonts?.ready.then(yangila);
    window.addEventListener("load", yangila, { once: true });
    // Hodisalar bitta tinglovchi orqali: element yoki ota-onasida `data-event` bo‘lsa, yuboriladi.
    const bosildi = (e: MouseEvent) => {
      const havola = (e.target as HTMLElement).closest("a");
      const el = havola?.closest<HTMLElement>("#kino [data-event]");
      if (el) track(el.dataset.event as LandingHodisa, el.dataset.eventDetail);
    };
    document.addEventListener("click", bosildi);
    return () => {
      tirik = false;
      window.removeEventListener("load", yangila);
      document.removeEventListener("click", bosildi);
    };
  }, []);

  return <>{children}</>;
}
