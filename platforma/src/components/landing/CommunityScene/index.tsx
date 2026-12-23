"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SceneTransition } from "@/components/motion/SceneTransition";
import { TextReveal } from "@/components/motion/TextReveal";
import { Container } from "@/components/ui/primitives";
import { gsap, ScrollTrigger } from "@/lib/gsap/registerPlugins";
import { DUR, EASE } from "@/lib/gsap/animationConfig";
import { useGSAPScope } from "@/hooks/useGSAPScope";
import { formatSon } from "@/lib/utils";
import { KANALLAR, MAKONLAR, type LandingMalumoti } from "../content";

/**
 * V PARDA · HAMJAMIYAT
 * Storyboard: tun tugaydi. Fon qorong‘idan iliq qaymoq rangga o‘tadi, Nurlee va Lumi birga nihol
 * sug‘oradi. Yolg‘izlik hissi o‘rnini «biz» egallaydi. To‘rtta makon gazeta ustunidek qator bo‘lib
 * ochiladi, pastda haqiqiy raqamlar (faqat bazada bo‘lsa) sanab chiqiladi.
 * Timeline: rasm scrub bilan ko‘tariladi, qatorlar batch bilan kiradi, raqamlar bir marta sanaladi.
 */
export function CommunityScene({ statistika }: { statistika: LandingMalumoti["statistika"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAPScope(root, ({ reduce }) => {
    if (reduce) return;
    gsap.fromTo(
      "[data-rasm]",
      { yPercent: 10, scale: 0.94 },
      {
        yPercent: -4,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: "[data-rasm]", start: "top bottom", end: "bottom 40%", scrub: 0.6 },
      },
    );
    gsap.set("[data-qator]", { autoAlpha: 0, y: 28 });
    ScrollTrigger.batch("[data-qator]", {
      start: "top 88%",
      once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: DUR.asosiy, ease: EASE.nur, stagger: 0.09 }),
    });
    gsap.utils.toArray<HTMLElement>("[data-son]").forEach((el) => {
      const son = Number(el.dataset.son);
      const holat = { v: 0 };
      gsap.to(holat, {
        v: son,
        duration: 1.6,
        ease: "power2.out",
        snap: { v: 1 },
        onUpdate: () => {
          el.textContent = formatSon(holat.v);
        },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });
  });

  return (
    <section id="hamjamiyat" ref={root} aria-labelledby="k-hamjamiyat" className="relative">
      <div aria-hidden="true" className="k-cream-in h-[38vh]" />
      <div className="bg-[var(--k-cream)] pb-24 lg:pb-36">
        <Container>
          <SceneTransition raqam="V" nom="Hamjamiyat" qoramtir />
          <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
            <div>
              <TextReveal id="k-hamjamiyat" className="k-title k-ink">
                Bu yo‘lda yolg‘iz emassiz.
              </TextReveal>
              <p className="k-ink-mute mt-6 max-w-lg text-pretty text-lg leading-relaxed">
                Savol bergan ham, javob bergan ham shu yerda. Kimdir sizdan bir qadam oldinda, kimdir bir
                qadam ortda. Ikkalasi ham kerak.
              </p>
            </div>
            <Image
              data-rasm
              src="/kino/nihol.webp"
              alt="Lumi leykada niholni sug‘ormoqda, Nurlee kitob bilan yonida turibdi"
              width={1152}
              height={864}
              sizes="(min-width: 1024px) 44vw, 92vw"
              className="h-auto w-full rounded-[1.75rem] will-change-transform"
            />
          </div>

          <ul data-event="community_cta_click" className="mt-16 border-b border-black/10 lg:mt-24">
            {MAKONLAR.map((m, i) => (
              <li key={m.href} data-qator>
                <Link
                  href={m.href}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-t border-black/10 py-6 transition-colors duration-300 hover:bg-black/[0.03] sm:grid-cols-[4rem_1fr_1fr_auto] lg:py-8"
                >
                  <span className="k-eyebrow k-ink-mute">{String(i + 1).padStart(2, "0")}</span>
                  <span className="k-ink text-3xl font-black tracking-tight transition-transform duration-500 group-hover:translate-x-2 lg:text-5xl">
                    {m.nom}
                  </span>
                  <span className="k-ink-mute col-start-2 text-pretty sm:col-start-auto">{m.izoh}</span>
                  <ArrowUpRight
                    className="k-ink size-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 max-sm:row-start-1 max-sm:col-start-3"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div data-qator>
              <p className="k-eyebrow k-ink-mute">Telegramda ham birgamiz</p>
              <ul data-event="community_cta_click" data-event-detail="telegram" className="mt-4 flex flex-wrap gap-2.5">
                {KANALLAR.map((k) => (
                  <li key={k.href}>
                    <a
                      href={k.href}
                      target="_blank"
                      rel="noopener"
                      className="k-ink inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-sm font-bold transition-colors duration-300 hover:border-black/40 hover:bg-black/5"
                    >
                      {k.nom}
                      <span className="k-ink-mute font-medium">{k.izoh}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {statistika.length > 0 ? (
              <dl data-qator className="flex flex-wrap gap-x-10 gap-y-6">
                {statistika.map((s) => (
                  <div key={s.izoh}>
                    <dd data-son={s.son} className="k-ink text-5xl font-black tabular-nums tracking-tight">
                      {formatSon(s.son)}
                    </dd>
                    <dt className="k-eyebrow k-ink-mute mt-1">{s.izoh}</dt>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </Container>
      </div>
      <div aria-hidden="true" className="k-cream-in h-[30vh] -scale-y-100" />
    </section>
  );
}
