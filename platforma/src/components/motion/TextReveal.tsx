"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap/registerPlugins";
import { DUR, EASE, STAGGER } from "@/lib/gsap/animationConfig";
import { useGSAPScope } from "@/hooks/useGSAPScope";

/**
 * Sarlavha qatorma-qator niqob ortidan ko‘tariladi (SplitText, mask: lines).
 * autoSplit: shrift yuklangach yoki kenglik o‘zgarganda qatorlar qayta bo‘linadi,
 * animatsiya esa onSplit ichida yaratilgani uchun yangi qatorlarga to‘g‘ri bog‘lanadi.
 */
export function TextReveal({
  children,
  as = "h2",
  className,
  id,
  delay = 0,
  start = "top 84%",
}: {
  children: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
  delay?: number;
  start?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const Tag = as as "h2";

  useGSAPScope(ref, ({ reduce }) => {
    const el = ref.current;
    if (!el || reduce) return;
    // Trigger bir marta va SplitText'dan tashqarida yaratiladi: qayta bo‘linish (shrift yuklanishi,
    // kenglik o‘zgarishi) ScrollTrigger.refresh ichida ro‘y berishi mumkin, u yerda yangi trigger ochib bo‘lmaydi.
    let korindi = false;
    let tween: gsap.core.Tween | undefined;
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) => {
        tween = gsap.from(self.lines, {
          yPercent: 108,
          duration: DUR.sekin,
          ease: EASE.kino,
          stagger: STAGGER.qator,
          delay,
          paused: true,
        });
        if (korindi) tween.progress(1);
        return tween;
      },
    });
    ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () => {
        korindi = true;
        tween?.play();
      },
    });
  });

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
