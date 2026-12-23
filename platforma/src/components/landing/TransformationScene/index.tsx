"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "@/lib/gsap/registerPlugins";
import { SCRUB } from "@/lib/gsap/scrollConfig";
import { useGSAPScope } from "@/hooks/useGSAPScope";

/**
 * VI PARDA · O‘ZGARISH (kulminatsiya)
 * Storyboard: yana tun, lekin boshqacha. Ekranda «Bugun»: o‘ylanib turgan Nurlee. Nur chizig‘i
 * chapdan o‘ngga o‘tadi va ortidan «Ertaga» ochiladi: Nurlee va Lumi nurli yo‘lda birga ketmoqda.
 * Oxirida brendning asosiy gapi so‘zma-so‘z yonadi.
 * Timeline: bitta scrub timeline. Kompyuterda sahna qotadi (pin), telefonda sahna sticky bo‘lmaydi,
 * shunchaki ekrandan o‘tayotganda ochiladi. Ochilish clip-path bilan: CSS o‘zgaruvchi tween qilinadi,
 * shunda rasm va tikuv chizig‘i bitta qiymatdan o‘qiydi.
 */
export function TransformationScene() {
  const root = useRef<HTMLElement>(null);

  useGSAPScope(root, ({ desktop, reduce }) => {
    if (reduce) return;
    const sahna = root.current!.querySelector<HTMLElement>("[data-sahna]")!;
    gsap.set(sahna, { "--ochilish": 0 });
    gsap.set("[data-soz]", { opacity: 0.16 });
    gsap.set("[data-gap]", { autoAlpha: 0 });
    gsap.set("[data-parda]", { autoAlpha: 0 });
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: desktop
          ? { trigger: sahna, start: "top top", end: "+=220%", pin: true, scrub: SCRUB, anticipatePin: 1 }
          : { trigger: sahna, start: "top 75%", end: "bottom 60%", scrub: 0.5 },
      })
      .fromTo("[data-bugun]", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.12 }, 0)
      .to(sahna, { "--ochilish": 1, duration: 0.5, ease: "power1.inOut" }, 0.14)
      .to("[data-bugun]", { autoAlpha: 0, duration: 0.1 }, 0.3)
      .fromTo("[data-ertaga]", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.44)
      .fromTo("[data-eski]", { scale: 1 }, { scale: 1.08, duration: 0.64 }, 0)
      .fromTo("[data-yangi]", { scale: 1.12 }, { scale: 1, duration: 0.6 }, 0.14)
      .to("[data-tikuv]", { autoAlpha: 0, duration: 0.05 }, 0.62)
      .to("[data-parda]", { autoAlpha: 0.72, duration: 0.14 }, 0.64)
      .to("[data-ertaga]", { autoAlpha: 0, duration: 0.08 }, 0.64)
      .to("[data-gap]", { autoAlpha: 1, duration: 0.08 }, 0.66)
      .to("[data-soz]", { opacity: 1, stagger: 0.022, duration: 0.05 }, 0.7);
  });

  return (
    <section id="ozgarish" ref={root} aria-labelledby="k-ozgarish" className="relative">
      <div
        data-sahna
        className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
        style={{ "--ochilish": 1 } as React.CSSProperties}
      >
        <div data-eski className="absolute inset-0 flex items-center justify-center">
          <Image
            src="/kino/oylash.webp"
            alt=""
            width={1024}
            height={1024}
            sizes="(min-width: 1024px) 60vh, 80vw"
            className="k-plate h-auto w-[min(80vw,62vh)]"
          />
        </div>
        <div
          data-yangi-qobiq
          className="absolute inset-0 bg-[var(--k-bg)]"
          style={{ clipPath: "inset(0 calc((1 - var(--ochilish)) * 100%) 0 0)" }}
        >
          <div data-yangi className="absolute inset-0 flex items-center justify-center">
            <Image
              src="/kino/yol.webp"
              alt="Nurlee va Lumi nurli yo‘l bo‘ylab ufq tomon birga ketmoqda"
              width={1344}
              height={756}
              sizes="100vw"
              className="k-plate h-auto w-[min(100vw,128vh)] max-w-none"
            />
          </div>
        </div>
        <span
          data-tikuv
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-[var(--color-gold-300)] shadow-[0_0_28px_6px_rgb(229_180_84/0.55)]"
          style={{ left: "calc(var(--ochilish) * 100%)" }}
        />
        <div data-parda aria-hidden="true" className="absolute inset-0 bg-[var(--k-bg)] opacity-[0.72]" />

        <p data-bugun aria-hidden="true" className="k-display k-outline invisible absolute left-[6vw] top-[16%]">
          Bugun
        </p>
        <p data-ertaga aria-hidden="true" className="k-display k-gold invisible absolute bottom-[12%] right-[6vw]">
          Ertaga
        </p>

        <div data-gap className="relative mx-auto max-w-[1100px] px-6 text-center">
          <p className="k-eyebrow k-gold">VI parda · O‘zgarish</p>
          <h2 id="k-ozgarish" className="k-title mt-6 text-balance">
            {"Insonning bugungi darajasi uning ertangi imkoniyatlariga chegara emas."
              .split(" ")
              .map((soz, i) => (
                <span key={i} data-soz className="inline-block whitespace-pre">
                  {soz}{" "}
                </span>
              ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
