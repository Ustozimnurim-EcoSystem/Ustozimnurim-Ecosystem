"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap/registerPlugins";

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
    return () => {
      tirik = false;
      window.removeEventListener("load", yangila);
    };
  }, []);

  return <>{children}</>;
}
