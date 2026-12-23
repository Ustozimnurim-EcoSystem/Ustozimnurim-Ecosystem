"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap/registerPlugins";
import { SCRUB } from "@/lib/gsap/scrollConfig";
import { useGSAPScope } from "@/hooks/useGSAPScope";
import { cn } from "@/lib/utils";

/**
 * Pardalar orasidagi o‘tish: Nurlee kitobidan chiqqan nur chizig‘i skroll bilan cho‘ziladi
 * va yangi parda nomini ochadi. Hikoyani bitta ip bilan bog‘laydi.
 */
export function SceneTransition({
  raqam,
  nom,
  className,
  qoramtir = false,
}: {
  raqam: string;
  nom: string;
  className?: string;
  /** Och fonli pardada matn rangi to‘q bo‘ladi. */
  qoramtir?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAPScope(ref, ({ reduce }) => {
    if (reduce) return;
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ref.current, start: "top 92%", end: "top 55%", scrub: SCRUB },
      })
      .from("[data-seam]", { scaleX: 0 })
      .from("[data-label]", { autoAlpha: 0, x: -16 }, 0.35);
  });

  return (
    <div ref={ref} className={cn("flex items-center gap-5", className)}>
      <p data-label className={cn("k-eyebrow shrink-0", qoramtir ? "k-ink-mute" : "k-gold")}>
        {raqam} parda · {nom}
      </p>
      <span data-seam aria-hidden="true" className="k-seam flex-1" />
    </div>
  );
}
