"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap/registerPlugins";
import { useGSAPScope } from "@/hooks/useGSAPScope";
import { PARDALAR } from "@/components/landing/content";
import { track } from "@/lib/analytics";

/**
 * Hikoya ipi: ekran chetidagi nur chizig‘i skroll bilan to‘ladi, yonida pardalar ro‘yxati.
 * Foydalanuvchi qayerda ekanini va oldinda nima borligini biladi; nomlar bosilsa o‘sha pardaga o‘tadi.
 * DOMda sahnalardan keyin turadi: pin oraliqlari hisoblangach yaratiladi.
 */
export function ScrollProgress({ rootSelector }: { rootSelector: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAPScope(ref, ({ reduce }) => {
    const root = document.querySelector<HTMLElement>(rootSelector);
    const nav = ref.current;
    if (!root || !nav) return;
    const havolalar = gsap.utils.toArray<HTMLAnchorElement>("[data-parda]", nav);

    if (!reduce) {
      gsap.fromTo(
        "[data-fill]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.3 } },
      );
    }
    // Ro‘yxat faqat hikoya ichida ko‘rinadi: tepada va footerda yashirin.
    ScrollTrigger.create({
      trigger: root,
      start: "top+=200 top",
      end: "bottom bottom-=120",
      onToggle: (self) => gsap.to(nav, { autoAlpha: self.isActive ? 1 : 0, duration: reduce ? 0 : 0.4 }),
    });
    havolalar.forEach((a) => {
      const sahna = document.getElementById(a.dataset.parda ?? "");
      if (!sahna) return;
      ScrollTrigger.create({
        trigger: sahna,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => {
          a.toggleAttribute("data-faol", self.isActive);
          if (self.isActive) track("section_view", a.dataset.parda);
          if (self.isActive) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        },
      });
    });
  });

  return (
    <nav
      ref={ref}
      aria-label="Hikoya pardalari"
      className="invisible fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 opacity-0 min-[1500px]:flex min-[1500px]:items-stretch min-[1500px]:gap-4"
    >
      <span aria-hidden="true" className="relative w-px bg-white/10">
        <span data-fill className="absolute inset-0 origin-top bg-[var(--color-gold-400)] shadow-[0_0_12px_var(--color-gold-400)]" />
      </span>
      <ol className="flex flex-col gap-3 py-1">
        {PARDALAR.map((p, i) => (
          <li key={p.id}>
            <a
              href={`#${p.id}`}
              data-parda={p.id}
              className="k-eyebrow group flex items-center gap-2 text-[0.62rem] text-white/35 mix-blend-difference transition-colors duration-300 hover:text-white/80 data-[faol]:text-[var(--color-gold-300)]"
            >
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 group-data-[faol]:opacity-100">
                {p.nom}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
