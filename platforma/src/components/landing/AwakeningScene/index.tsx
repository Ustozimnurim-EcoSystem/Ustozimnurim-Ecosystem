"use client";

import Image from "next/image";
import { useRef } from "react";
import ScrollReveal from "@/components/react-bits/ScrollReveal";
import { Parallax } from "@/components/motion/Parallax";
import { SceneTransition } from "@/components/motion/SceneTransition";
import { Container } from "@/components/ui/primitives";
import { gsap, ScrollTrigger } from "@/lib/gsap/registerPlugins";
import { DUR, EASE } from "@/lib/gsap/animationConfig";
import { useGSAPScope } from "@/hooks/useGSAPScope";
import { SHUBHALAR } from "../content";

/**
 * II PARDA · ANGLASH
 * Storyboard: nur torayadi, Nurlee o‘ylanib qoladi. Ichki ovoz so‘zma-so‘z yorishadi (o‘qish tezligini
 * foydalanuvchi skroll bilan boshqaradi), keyin uchta shubha birin-ketin chiqadi va har biriga
 * platformadagi haqiqiy javob beriladi.
 * Harakat: matnni React Bits ScrollReveal (GSAP scrub) boshqaradi; shubhalar ScrollTrigger.batch bilan.
 * Bir xil effekt ikki joydan boshqarilmaydi.
 */
export function AwakeningScene() {
  const root = useRef<HTMLElement>(null);

  useGSAPScope(root, ({ reduce }) => {
    if (reduce) return;
    gsap.set("[data-shubha]", { autoAlpha: 0, y: 36 });
    ScrollTrigger.batch("[data-shubha]", {
      start: "top 86%",
      once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: DUR.asosiy, ease: EASE.nur, stagger: 0.14 }),
    });
  });

  return (
    <section id="anglash" ref={root} aria-labelledby="k-anglash" className="relative py-24 lg:py-40">
      <Container>
        <SceneTransition raqam="II" nom="Anglash" />
        <h2 id="k-anglash" className="sr-only">
          Anglash: boshlashdan oldingi savollar
        </h2>

        <div className="mt-12 grid items-start gap-10 lg:mt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Parallax siljish={9} className="mx-auto w-[min(78vw,440px)] lg:sticky lg:top-28 lg:w-full">
            <Image
              src="/kino/oylash.webp"
              alt="Nurlee iyagini ushlab o‘ylanib turibdi, tepasida nurli so‘roq belgisi"
              width={1024}
              height={1024}
              sizes="(min-width: 1024px) 36vw, 78vw"
              className="k-plate h-auto w-full"
            />
          </Parallax>

          <div>
            <ScrollReveal
              baseOpacity={0.14}
              baseRotation={0}
              blurStrength={3}
              highlightColor="#e5b454"
              wordAnimationEnd="bottom 58%"
              containerClassName="!my-0"
              textClassName="!text-[clamp(1.7rem,3.6vw,3.2rem)] !leading-[1.22] !font-extrabold tracking-tight k-ivory"
            >
              Hamma shu yerdan boshlaydi. Qo‘lda hech narsa yo‘q, ichda esa bitta savol bor. O‘sha savol
              sizni shu sahifagacha olib keldi. Demak, yo‘l allaqachon boshlangan.
            </ScrollReveal>

            <ul className="mt-14 grid gap-px lg:mt-20">
              {SHUBHALAR.map(({ savol, javob }, i) => (
                <li
                  key={savol}
                  data-shubha
                  className="grid gap-2 border-t border-white/10 py-7 sm:grid-cols-[3.5rem_1fr_1.2fr] sm:gap-8"
                >
                  <span className="k-eyebrow k-gold pt-2">{String(i + 1).padStart(2, "0")}</span>
                  <p className="k-ivory text-2xl font-black tracking-tight">«{savol}»</p>
                  <p className="k-mute text-pretty leading-relaxed">{javob}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
