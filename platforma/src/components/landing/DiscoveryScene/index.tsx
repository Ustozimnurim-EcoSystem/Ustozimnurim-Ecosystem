"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { SceneTransition } from "@/components/motion/SceneTransition";
import { TextReveal } from "@/components/motion/TextReveal";
import { gsap, ScrollTrigger } from "@/lib/gsap/registerPlugins";
import { DUR, EASE, STAGGER } from "@/lib/gsap/animationConfig";
import { SCRUB } from "@/lib/gsap/scrollConfig";
import { useGSAPScope } from "@/hooks/useGSAPScope";
import { cn } from "@/lib/utils";
import { YONALISHLAR, type KursQisqa, type YonalishMatni } from "../content";
import { Glyph } from "./Glyph";

/** Har panel o‘z o‘lchami va balandligida: bir xil kartalar qatori emas, makon ichidagi sayr. */
const SHAKL = [
  "lg:w-[34rem] lg:self-start lg:mt-[4vh]",
  "lg:w-[27rem] lg:self-end lg:mb-[3vh]",
  "lg:w-[30rem] lg:self-center",
  "lg:w-[26rem] lg:self-start lg:mt-[9vh]",
  "lg:w-[33rem] lg:self-end lg:mb-[6vh]",
];

function Holat({ y, kurslar, bazaBor }: { y: YonalishMatni; kurslar: KursQisqa[]; bazaBor: boolean }) {
  if (y.ochilmagan) {
    const tashqi = y.ochilmagan.havola.startsWith("http");
    return (
      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="k-eyebrow k-mute">Hali ochilmagan</p>
        <p className="k-mute mt-2 text-sm leading-relaxed">{y.ochilmagan.izoh}</p>
        <Link
          href={y.ochilmagan.havola}
          {...(tashqi ? { target: "_blank", rel: "noopener" } : {})}
          className="k-gold k-link mt-4 inline-flex items-center gap-1.5 text-sm font-bold"
        >
          {y.ochilmagan.havolaMatni}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }
  const royxat = kurslar.filter((k) => k.yonalish_slug === y.slug);
  return (
    <div className="mt-6 border-t border-white/10 pt-5">
      {bazaBor ? (
        royxat.length > 0 ? (
          <>
            <p className="k-eyebrow k-gold">{royxat.length} ta kurs ochiq</p>
            <ul className="mt-2 space-y-1">
              {royxat.map((k) => (
                <li key={k.slug}>
                  <Link href={`/kurslar/${k.slug}`} className="k-ivory k-link text-sm font-semibold">
                    {k.nom} · {k.darslar_soni} dars
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="k-eyebrow k-mute">Bu yo‘nalishda hali kurs yo‘q</p>
        )
      ) : null}
      <Link
        href={`/yonalishlar/${y.slug}`}
        className="k-gold k-link mt-4 inline-flex items-center gap-1.5 text-sm font-bold"
      >
        Yo‘nalishni ochish
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

/**
 * III PARDA · KASHFIYOT
 * Storyboard: Nurlee kitobni Lumiga ko‘rsatadi va olam ochiladi. Kompyuterda sahna qotadi, yo‘nalishlar
 * gorizontal makon bo‘lib yonidan o‘tadi; har biri kadrga kirganda belgisi chiziladi va matni ko‘tariladi.
 * Telefonda oddiy ustun: panellar ko‘ringanda birin-ketin ochiladi.
 * Timeline: bitta gorizontal tween (ease: none, pin, scrub) + har panel uchun containerAnimation trigger.
 * Kursor nuri: React Bits SpotlightCard (GSAP bu effektga tegmaydi).
 */
export function DiscoveryScene({ kurslar, bazaBor }: { kurslar: KursQisqa[]; bazaBor: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGSAPScope(root, ({ desktop, reduce }) => {
    if (reduce) return;
    const panellar = gsap.utils.toArray<HTMLElement>("[data-panel]");
    const ochil = (panel: HTMLElement, st: ScrollTrigger.Vars) => {
      gsap
        .timeline({ defaults: { ease: EASE.nur, duration: DUR.asosiy }, scrollTrigger: st })
        .from(panel.querySelectorAll("[data-chiz]"), { drawSVG: 0, duration: 1.5, ease: "power2.inOut", stagger: 0.12 }, 0)
        .from(panel.querySelectorAll("[data-kir]"), { autoAlpha: 0, y: 34, stagger: STAGGER.element }, 0.1);
    };

    if (!desktop) {
      panellar.forEach((p) => ochil(p, { trigger: p, start: "top 82%", once: true }));
      return;
    }

    const yol = root.current!.querySelector<HTMLElement>("[data-yol]")!;
    const masofa = () => Math.max(0, yol.scrollWidth - window.innerWidth);
    const surish = gsap.to(yol, {
      x: () => -masofa(),
      ease: "none", // containerAnimation uchun shart
      scrollTrigger: {
        trigger: "[data-sahna]",
        start: "top top",
        end: () => `+=${masofa()}`,
        pin: true,
        scrub: SCRUB,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    panellar.forEach((p) =>
      ochil(p, { trigger: p, containerAnimation: surish, start: "left 82%", toggleActions: "play none none reverse" }),
    );
    // Katta raqamlar panelga nisbatan sekinroq suzadi: chuqurlik.
    gsap.utils.toArray<HTMLElement>("[data-raqam]").forEach((r) =>
      gsap.fromTo(
        r,
        { xPercent: 30 },
        {
          xPercent: -30,
          ease: "none",
          scrollTrigger: { trigger: r, containerAnimation: surish, start: "left right", end: "right left", scrub: true },
        },
      ),
    );
  });

  return (
    <section id="kashfiyot" ref={root} aria-labelledby="k-kashfiyot" className="relative">
      <div data-sahna className="relative overflow-hidden py-24 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0">
        <div className="px-5 sm:px-8 lg:absolute lg:inset-x-0 lg:top-24 lg:px-[6vw]">
          <SceneTransition raqam="III" nom="Kashfiyot" />
        </div>

        <div data-yol className="mt-12 flex flex-col gap-6 px-5 sm:px-8 lg:mt-0 lg:h-[66vh] lg:w-max lg:flex-row lg:items-stretch lg:gap-10 lg:px-[6vw] lg:will-change-transform">
          <div className="flex shrink-0 flex-col justify-center lg:w-[42rem] lg:pr-10">
            <TextReveal id="k-kashfiyot" className="k-title">
              Bu yerda beshta eshik bor.
            </TextReveal>
            <p className="k-mute mt-6 max-w-md text-pretty text-lg leading-relaxed">
              Hammasi bir vaqtda ochilmagan. Qaysi biri bugun ochiq, qaysi biri hali yo‘lda ekanini
              yashirmaymiz.
            </p>
            <Image
              src="/kino/uchrashuv.webp"
              alt="Nurlee nurli kitobni Lumiga ko‘rsatmoqda, Lumi hayrat bilan qarab turibdi"
              width={1024}
              height={1024}
              sizes="(min-width: 1024px) 22rem, 70vw"
              className="k-plate mt-6 h-auto w-[min(70vw,22rem)] self-center lg:self-start"
            />
          </div>

          {YONALISHLAR.map((y, i) => (
            <SpotlightCard
              key={y.kalit}
              data-panel
              data-event="learning_path_select"
              data-event-detail={y.kalit}
              spotlightColor="#e5b454"
              intensity={0.2}
              spotlightSize={320}
              borderGlow={0.8}
              className={cn("flex shrink-0 flex-col !rounded-[1.75rem] !p-8 lg:!p-10", SHAKL[i])}
              style={{ "--spotlight-card-surface": "#120d0a", "--spotlight-card-border": "rgb(229 180 84 / 0.16)" } as React.CSSProperties}
            >
              <span
                data-raqam
                aria-hidden="true"
                className="k-outline pointer-events-none absolute -right-2 -top-6 select-none text-[11rem] font-black leading-none tracking-tighter"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <Glyph kalit={y.kalit} className="k-gold h-24 w-28" />
              <p data-kir className="k-eyebrow k-mute mt-8">
                {y.shior}
              </p>
              <h3 data-kir className="k-ivory mt-2 text-4xl font-black tracking-tight lg:text-5xl">
                {y.nom}
              </h3>
              <p data-kir className="k-mute mt-4 text-pretty leading-relaxed">
                {y.tavsif}
              </p>
              <div data-kir className="mt-auto">
                <Holat y={y} kurslar={kurslar} bazaBor={bazaBor} />
              </div>
            </SpotlightCard>
          ))}
          <span aria-hidden="true" className="hidden shrink-0 lg:block lg:w-[10vw]" />
        </div>
      </div>
    </section>
  );
}
