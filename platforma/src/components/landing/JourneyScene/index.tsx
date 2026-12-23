"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Parallax } from "@/components/motion/Parallax";
import { SceneTransition } from "@/components/motion/SceneTransition";
import { TextReveal } from "@/components/motion/TextReveal";
import { Container } from "@/components/ui/primitives";
import { gsap } from "@/lib/gsap/registerPlugins";
import { DUR, EASE } from "@/lib/gsap/animationConfig";
import { useGSAPScope } from "@/hooks/useGSAPScope";
import { cn } from "@/lib/utils";
import { BEKATLAR } from "../content";

/**
 * IV PARDA · YO‘L
 * Storyboard: bitta nur chizig‘i beshta bekatdan o‘tadi: bilim, mashq, sinov, loyiha, natija.
 * Skroll bilan chiziq chiziladi (DrawSVG), nur nuqtasi yo‘l bo‘ylab yuradi (MotionPath),
 * nuqta yetgan bekat yonadi. Kompyuterda yo‘l ilon izi, telefonda chap chetdagi to‘g‘ri chiziq.
 * Yo‘l geometriyasi bekatlarning haqiqiy joyidan hisoblanadi, kenglik o‘zgarsa sahna qayta quriladi.
 */
export function JourneyScene() {
  const root = useRef<HTMLElement>(null);
  const xarita = useRef<HTMLDivElement>(null);
  const [kenglik, setKenglik] = useState(0);

  useEffect(() => {
    const el = xarita.current;
    if (!el) return;
    let t: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(([e]) => {
      clearTimeout(t);
      t = setTimeout(() => setKenglik(Math.round(e.contentRect.width)), 180);
    });
    ro.observe(el);
    return () => {
      clearTimeout(t);
      ro.disconnect();
    };
  }, []);

  useGSAPScope(
    root,
    ({ reduce }) => {
      const el = xarita.current;
      if (!el || !kenglik) return;
      const svg = el.querySelector("svg")!;
      const tugunlar = gsap.utils.toArray<HTMLElement>("[data-tugun]", el);
      const asos = el.getBoundingClientRect();
      const nuqtalar = tugunlar.map((t) => {
        const r = t.getBoundingClientRect();
        return { x: r.left - asos.left + r.width / 2, y: r.top - asos.top + r.height / 2 };
      });
      const d = nuqtalar
        .map((p, i) => {
          if (i === 0) return `M${p.x},0 L${p.x},${p.y}`;
          const o = nuqtalar[i - 1];
          const m = (o.y + p.y) / 2;
          return `C${o.x},${m} ${p.x},${m} ${p.x},${p.y}`;
        })
        .join(" ");
      svg.setAttribute("viewBox", `0 0 ${asos.width} ${asos.height}`);
      svg.querySelectorAll("path").forEach((p) => p.setAttribute("d", d));
      if (reduce) return;

      const nur = svg.querySelector<SVGPathElement>("[data-nur]")!;
      const uzunlik = nur.getTotalLength();
      gsap.set("[data-yoritgich]", { autoAlpha: 1 });
      const tl = gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top 62%", end: "bottom 62%", scrub: 0.5 },
        })
        .fromTo(nur, { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 1 }, 0)
        .to("[data-yoritgich]", { motionPath: { path: nur, align: nur, alignOrigin: [0.5, 0.5] }, duration: 1 }, 0);

      // Har bekat nur nuqtasi aynan unga yetganda yonadi: vaqt yo‘l uzunligidan olinadi.
      tugunlar.forEach((t, i) => {
        const bekat = t.closest<HTMLElement>("[data-bekat]")!;
        const onda = i % 2 === 1 && window.innerWidth >= 1024;
        let ulush = 0;
        for (let s = 0; s <= 200; s++) {
          const p = nur.getPointAtLength((uzunlik * s) / 200);
          if (p.y >= nuqtalar[i].y - 1) {
            ulush = s / 200;
            break;
          }
        }
        tl.fromTo(t, { scale: 0.4, backgroundColor: "#2a1f17" }, { scale: 1, backgroundColor: "#e5b454", duration: 0.03 }, Math.max(0, ulush - 0.015));
        gsap.from(bekat.querySelectorAll("[data-kir]"), {
          autoAlpha: 0,
          x: onda ? 40 : -40,
          duration: DUR.asosiy,
          ease: EASE.nur,
          stagger: 0.07,
          scrollTrigger: { trigger: bekat, start: "top 72%", toggleActions: "play none none reverse" },
        });
      });
    },
    [kenglik],
  );

  return (
    <section id="yol" ref={root} aria-labelledby="k-yol" className="relative py-24 lg:py-40">
      <Container>
        <SceneTransition raqam="IV" nom="Yo‘l" />
        <div className="mt-12 grid items-end gap-10 lg:mt-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <TextReveal id="k-yol" className="k-title">
              O‘qib emas, qilib o‘rganiladi.
            </TextReveal>
            <p className="k-mute mt-6 max-w-lg text-pretty text-lg leading-relaxed">
              Har kurs bir xil yo‘ldan o‘tadi. Beshta bekat, har birida qo‘lingiz ishlaydi.
            </p>
          </div>
          <Parallax siljish={8} className="mx-auto w-[min(88vw,520px)] lg:w-full">
            <Image
              src="/kino/dars.webp"
              alt="Lumi noutbukda yozmoqda, Nurlee yonida kitob bilan kuzatib turibdi"
              width={1152}
              height={864}
              sizes="(min-width: 1024px) 40vw, 88vw"
              className="k-plate h-auto w-full"
            />
          </Parallax>
        </div>

        <div ref={xarita} className="relative mt-16 lg:mt-24">
          <svg aria-hidden="true" fill="none" className="pointer-events-none absolute inset-0 size-full overflow-visible">
            <path stroke="rgb(255 255 255 / 0.09)" strokeWidth="1.5" strokeDasharray="2 8" strokeLinecap="round" />
            <path data-nur stroke="#e5b454" strokeWidth="2" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 6px #e5b454)" }} />
            <circle data-yoritgich className="invisible" r="7" fill="#f9ecc9" style={{ filter: "drop-shadow(0 0 12px #e5b454)" }} />
          </svg>

          <ol className="relative grid gap-16 lg:gap-28">
            {BEKATLAR.map((b, i) => {
              const onda = i % 2 === 1;
              return (
                <li key={b.nom} data-bekat className="relative lg:min-h-28">
                  <span
                    data-tugun
                    aria-hidden="true"
                    className={cn(
                      "absolute left-2 top-2 size-3 rounded-full bg-[#e5b454] lg:top-6",
                      onda ? "lg:left-[62%]" : "lg:left-[38%]",
                    )}
                  />
                  <div className={cn("pl-10 lg:w-[30%] lg:pl-0", onda ? "lg:ml-[68%]" : "lg:ml-[4%] lg:text-right")}>
                    <p data-kir className="k-eyebrow k-gold">
                      {String(i + 1).padStart(2, "0")} · {b.nom}
                    </p>
                    <h3 data-kir className="k-ivory mt-2 text-3xl font-black tracking-tight lg:text-4xl">
                      {b.sarlavha}
                    </h3>
                    <p data-kir className="k-mute mt-3 text-pretty leading-relaxed">
                      {b.matn}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
