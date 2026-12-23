"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap/registerPlugins";
import { useGSAPScope } from "@/hooks/useGSAPScope";

/**
 * Chuqurlik hissi: element skroll davomida fondan sekinroq yoki tezroq siljiydi.
 * Faqat transform ishlatiladi. Telefonda siljish ikki barobar kichik.
 */
export function Parallax({
  children,
  className,
  siljish = 12,
}: {
  children: React.ReactNode;
  className?: string;
  /** Foizda: musbat qiymat element yuqoriga suzadi. */
  siljish?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAPScope(ref, ({ reduce, mobile }) => {
    if (reduce) return;
    const k = mobile ? 0.5 : 1;
    gsap.fromTo(
      ref.current,
      { yPercent: siljish * k },
      {
        yPercent: -siljish * k,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  }, [siljish]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
