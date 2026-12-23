"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";
import { gsap, SplitText } from "@/lib/gsap/registerPlugins";
import { DUR, EASE, STAGGER } from "@/lib/gsap/animationConfig";
import { SCRUB } from "@/lib/gsap/scrollConfig";
import { useGSAPScope } from "@/hooks/useGSAPScope";
import { useDesktopMotion } from "@/hooks/useReducedMotion";

const HeroDust = dynamic(() => import("./HeroDust"), { ssr: false });

/**
 * I PARDA · UYG‘ONISH
 * Storyboard: qorong‘i. Nurlee kitobini ochadi, nur yoyiladi, savol harfma-harf ko‘tariladi:
 * «Men nimalarga qodirman?». Skroll: savol chuqurlikka ketadi, Nurlee yaqinlashadi, kitob nuri
 * kengayadi va pastda keyingi pardaga olib boradigan nur chizig‘i chiziladi.
 * Timeline: kirish (bir marta, logotip animatsiyasi tugagach) + skroll (kompyuterda pin va scrub).
 * Ikkalasi boshqa-boshqa elementni boshqaradi (ichki harflar va tashqi qobiq), to‘qnashmaydi.
 */
export function HeroScene() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const desktop = useDesktopMotion();
  const [zarra, setZarra] = useState(false);

  // WebGL faqat kompyuterda va brauzer bo‘shaganda yuklanadi.
  useEffect(() => {
    if (!desktop) return;
    const t = setTimeout(() => setZarra(true), 900);
    return () => clearTimeout(t);
  }, [desktop]);

  useGSAPScope(root, ({ desktop, reduce }) => {
    if (reduce) return;
    const html = document.documentElement;

    // --- Kirish ---
    const split = SplitText.create("[data-qator]", { type: "chars" });
    const kirish = gsap
      .timeline({ paused: true, defaults: { ease: EASE.nur, duration: DUR.asosiy } })
      .fromTo("[data-glow]", { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 2.2, ease: "power2.out" }, 0)
      // Rasm yashirilmaydi (faqat siljiydi): u sahifaning eng katta elementi, erta chizilsa LCP tez bo‘ladi.
      .fromTo("[data-art]", { y: 60, scale: 0.94 }, { y: 0, scale: 1, duration: DUR.sekin }, 0.15)
      .addLabel("savol", 0.45)
      .set("[data-title]", { autoAlpha: 1 }, "savol")
      .from(split.chars, { yPercent: 115, rotation: 6, duration: 1.1, ease: EASE.kino, stagger: STAGGER.harf }, "savol")
      .fromTo("[data-keyin]", { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, stagger: STAGGER.element }, "savol+=0.75");

    // Birinchi tashrifda logotip videosi o‘ynaydi: hikoya u yopilgandan keyin boshlanadi.
    let mo: MutationObserver | undefined;
    if (html.dataset.intro === "1") {
      mo = new MutationObserver(() => {
        if (html.dataset.intro === "1") return;
        mo?.disconnect();
        kirish.play();
      });
      mo.observe(html, { attributes: true, attributeFilter: ["data-intro"] });
    } else {
      kirish.play();
    }

    // --- Skroll ---
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: desktop
        ? {
            trigger: "[data-sahna]",
            start: "top top",
            end: "+=110%",
            pin: true,
            scrub: SCRUB,
            anticipatePin: 1,
            onUpdate: (self) => {
              progress.current = self.progress;
            },
          }
        : { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
    });
    if (desktop) {
      tl.to("[data-matn]", { yPercent: -22, scale: 0.86, autoAlpha: 0, transformOrigin: "0% 40%", duration: 0.55 }, 0)
        .to("[data-art-qobiq]", { scale: 1.22, xPercent: -14, yPercent: -4, duration: 1 }, 0)
        .to("[data-glow-qobiq]", { scale: 1.9, duration: 1 }, 0)
        .to("[data-ishora]", { autoAlpha: 0, duration: 0.15 }, 0)
        .fromTo("[data-ufq]", { scaleX: 0 }, { scaleX: 1, duration: 0.45 }, 0.5)
        .to("[data-art-qobiq]", { autoAlpha: 0.25, duration: 0.3 }, 0.7);
    } else {
      tl.to("[data-art-qobiq]", { yPercent: -10 }, 0).to("[data-matn]", { yPercent: -6 }, 0);
    }

    return () => mo?.disconnect();
  });

  return (
    <section id="uygonish" ref={root} aria-labelledby="k-savol" className="relative">
      <div
        data-sahna
        className="k-grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-28 lg:justify-center lg:pb-0"
      >
        <div data-glow-qobiq aria-hidden="true" className="absolute inset-0 origin-[72%_58%]">
          <div data-glow data-intro className="k-hero-glow" />
        </div>
        {desktop && zarra ? <HeroDust progress={progress} /> : null}
        <div aria-hidden="true" className="k-vignette" />

        <div
          data-art-qobiq
          className="pointer-events-none absolute inset-x-0 top-[5.5rem] mx-auto w-[min(44vw,230px)] origin-[50%_70%] lg:inset-x-auto lg:bottom-[-4%] lg:right-[3vw] lg:top-auto lg:w-[min(38vw,600px)]"
        >
          <Image
            data-art
            src="/kino/nurlee.webp"
            alt="Nurlee qo‘lida nur taralayotgan ochiq kitobni ushlab turibdi"
            width={898}
            height={1280}
            preload
            sizes="(min-width: 1024px) 38vw, 44vw"
            className="h-auto w-full drop-shadow-[0_40px_80px_rgb(0_0_0/0.7)]"
          />
        </div>

        <Container className="relative">
          <div data-matn className="max-w-[1000px]">
            <p data-keyin data-intro className="k-eyebrow k-gold">
              I parda · Uyg‘onish
            </p>
            <h1 id="k-savol" data-title data-intro aria-label="Men nimalarga qodirman?" className="k-display mt-5">
              <span data-qator aria-hidden="true" className="k-mask">
                Men
              </span>
              <span data-qator aria-hidden="true" className="k-mask lg:pl-[0.55em]">
                nimalarga
              </span>
              <span data-qator aria-hidden="true" className="k-mask k-gold">
                qodirman?
              </span>
            </h1>
            <p data-keyin data-intro className="k-mute mt-7 max-w-[30rem] text-pretty text-lg leading-relaxed sm:text-xl">
              Bu savolga javobni hech kim sizning o‘rningizga bera olmaydi. Lekin uni izlashda yolg‘iz
              qolmaysiz.
            </p>
            <div data-keyin data-intro data-event="hero_cta_click" className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/royxatdan-otish" size="lg">
                Yo‘lni boshlash
                <ArrowRight className="size-4.5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#anglash" variant="outline" size="lg">
                Hikoyani ko‘rish
              </ButtonLink>
            </div>
          </div>
        </Container>

        <p
          data-ishora
          data-keyin
          data-intro
          className="k-eyebrow k-mute absolute inset-x-0 bottom-7 hidden items-center justify-center gap-2 lg:flex"
        >
          Pastga <ArrowDown className="size-3.5" aria-hidden="true" />
        </p>
        <span data-ufq aria-hidden="true" className="k-seam absolute inset-x-0 bottom-0 origin-center" />
      </div>
    </section>
  );
}
