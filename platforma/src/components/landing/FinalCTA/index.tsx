"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import StarBorder from "@/components/react-bits/StarBorder";
import { TextReveal } from "@/components/motion/TextReveal";
import { Container } from "@/components/ui/primitives";
import { gsap, ScrollTrigger } from "@/lib/gsap/registerPlugins";
import { DUR, EASE, STAGGER } from "@/lib/gsap/animationConfig";
import { useGSAPScope } from "@/hooks/useGSAPScope";

/**
 * VII PARDA · TAKLIF
 * Storyboard: Nurlee to‘g‘ri tomoshabinga qaraydi va qo‘li bilan yo‘l ko‘rsatadi. Ortida nurlar sekin
 * aylanadi. Bitta gap, ikkita aniq qadam: ro‘yxatdan o‘tish yoki avval yo‘nalishlarni ko‘rish.
 * Timeline: sarlavha TextReveal bilan, qolganlari bitta kirish timeline bilan. Nurlar aylanishi faqat
 * ekranda ko‘ringanda ishlaydi. Tugma atrofidagi yulduz izi React Bits StarBorder (CSS), GSAP tegmaydi.
 */
export function FinalCTA() {
  const root = useRef<HTMLElement>(null);

  useGSAPScope(root, ({ reduce }) => {
    if (reduce) return;
    gsap
      .timeline({
        defaults: { ease: EASE.nur, duration: DUR.asosiy },
        scrollTrigger: { trigger: root.current, start: "top 62%", once: true },
      })
      .from("[data-nurlee]", { autoAlpha: 0, y: 70, scale: 0.9, duration: DUR.sekin }, 0)
      .from("[data-kir]", { autoAlpha: 0, y: 26, stagger: STAGGER.element }, 0.35);

    const aylanish = gsap.to("[data-nurlar]", { rotation: 360, duration: 90, ease: "none", repeat: -1, paused: true });
    ScrollTrigger.create({
      trigger: root.current,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => (self.isActive ? aylanish.play() : aylanish.pause()),
    });
  });

  return (
    <section
      id="taklif"
      ref={root}
      aria-labelledby="k-taklif"
      className="relative overflow-hidden pb-28 pt-24 lg:pb-40 lg:pt-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[18%] size-0">
        <div data-nurlar className="k-rays" />
      </div>
      <Container className="relative flex flex-col items-center text-center">
        <Image
          data-nurlee
          src="/kino/taklif.webp"
          alt="Nurlee qo‘li bilan oldinga, yo‘l tomon ishora qilmoqda"
          width={303}
          height={424}
          sizes="(min-width: 1024px) 220px, 160px"
          className="h-auto w-40 drop-shadow-[0_30px_60px_rgb(0_0_0/0.6)] lg:w-[220px]"
        />
        <p data-kir className="k-eyebrow k-gold mt-10">
          VII parda · Taklif
        </p>
        <TextReveal id="k-taklif" className="k-title mt-5 max-w-[16ch]">
          Kelajagingizni bugun qurishni boshlang.
        </TextReveal>
        <p data-kir className="k-mute mt-7 max-w-md text-pretty text-lg leading-relaxed">
          Ro‘yxatdan o‘tish bepul. Yo‘nalishni keyingi qadamda tanlaysiz va birinchi darsni ochasiz.
        </p>

        <div data-kir data-event="registration_start" className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <StarBorder
            as={Link}
            href="/royxatdan-otish"
            color="#e5b454"
            trailColor="#f9ecc9"
            duration={5}
            thickness={1.5}
            radius={999}
            backgroundColor="#e5b454"
            textColor="#080605"
            borderColor="rgb(229 180 84 / 0.4)"
            className="text-base font-extrabold"
          >
            <span className="inline-flex items-center gap-2 px-3 py-0.5">
              Ro‘yxatdan o‘tish
              <ArrowRight className="size-4.5" aria-hidden="true" />
            </span>
          </StarBorder>
          <Link href="/yonalishlar" className="k-ivory k-link px-4 py-3 font-bold">
            Avval yo‘nalishlarni ko‘rish
          </Link>
        </div>
        <p data-kir className="k-mute mt-8 text-sm">
          Hisobingiz bormi?{" "}
          <Link href="/kirish" className="k-gold k-link font-bold">
            Kirish
          </Link>
        </p>
      </Container>
    </section>
  );
}
