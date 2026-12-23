"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap/registerPlugins";

const KALIT = "un-intro"; // logotip videosi bilan bitta kalit: sessiyada bitta kirish ko‘rsatiladi
const DAVOMIYLIK = 2.2; // soniya, bosib turilmasa
const clamp = gsap.utils.clamp;

/**
 * «Zaryad» loaderi (faqat landing): 3D oltin U+N belgisi qirrasi bilan kirib yuzini ochadi, ichi suyuq
 * oltinga to‘ladi. Bosib tursangiz (yoki Probel) tezroq to‘ladi, kursor tomonga buriladi. To‘lganda belgi
 * yana qirrasiga buriladi, nur chizig‘iga aylanadi va ekranni ikkiga ochadi: ortidan hikoya boshlanadi.
 *
 * Ko‘rinishi `<html data-intro="1" data-intro-tur="zaryad">` orqali boshqariladi (sahifa chizilishidan
 * oldin `kirishScripti` qo‘yadi), shuning uchun miltillash yo‘q. Kam harakat rejimida umuman chiqmaydi.
 * Belgi kadrlari bitta sprite (9×3), burchak CSS o‘zgaruvchisi orqali tanlanadi; CSS'da translate/rotate
 * turgan elementlarda GSAP transform ishlatilmaydi, o‘rniga o‘zgaruvchi tween qilinadi.
 */
export function ZaryadLoader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      const el = root.current;
      if (!el || html.dataset.intro !== "1" || html.dataset.introTur !== "zaryad") return;
      const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
      const belgi = q("[data-belgi]");
      const quti = q("[data-quti]");
      const son = q("[data-son]");
      const chiziq = q("[data-chiziq]");

      const S = { a: -90, sc: 0.55, o: 0, k: 0 };
      const P = { v: 0 };
      const T = { v: 0 };
      const burilish = gsap.quickTo(T, "v", { duration: 1.1, ease: "elastic.out(1,0.6)" });
      let kadr = -1;
      let bosilgan = false;
      let klavish = false;
      let bosqich = 0;
      let korsatilgan = -1;
      let tugadi = false;

      const tolqin = (y: number, t: number, a: number, faza: number) => {
        let s = "polygon(";
        for (let i = 0; i <= 12; i++) {
          s += `${((i * 100) / 12).toFixed(1)}% ${(y + Math.sin(i * 0.9 + t / 170 + faza) * a).toFixed(2)}%,`;
        }
        return s + "100% 101%,0% 101%)";
      };

      const chiz = () => {
        const i = clamp(0, 26, Math.round((clamp(-90, 40, S.a + S.k + T.v) + 90) / 5));
        if (i !== kadr) {
          kadr = i;
          belgi.style.setProperty("--bp", `${(i % 9) * 12.5}% ${Math.floor(i / 9) * 50}%`);
        }
        belgi.style.transform = `scale(${S.sc.toFixed(3)})`;
        belgi.style.opacity = S.o.toFixed(2);
        const p = P.v;
        const hozir = performance.now();
        const y = 98.2 - 91.4 * p - (p >= 1 ? 9 : 0);
        const amp = p >= 1 ? 0 : ushlab() ? 4.6 : 1.5;
        belgi.style.setProperty("--cf", tolqin(y, hozir, amp, 0));
        belgi.style.setProperty("--cb", tolqin(y - 2, hozir * 0.8, amp * 0.8, 2.2));
        el.style.setProperty("--p", p.toFixed(3));
        const n = Math.round(p * 100);
        if (n !== korsatilgan) {
          korsatilgan = n;
          son.textContent = String(n).padStart(3, "0");
        }
        const b = p >= 0.75 ? 3 : p >= 0.5 ? 2 : p >= 0.25 ? 1 : 0;
        if (b > bosqich) {
          bosqich = b;
          // Har chorakda belgi silkinadi va prujinadek joyiga qaytadi.
          gsap.fromTo(S, { k: b % 2 ? 24 : -24 }, { k: 0, duration: 1.5, ease: "elastic.out(1,0.28)", overwrite: "auto" });
        }
      };
      const ushlab = () => bosilgan || klavish;
      const tezlik = () => {
        tolish.timeScale(ushlab() ? 3.4 : 1);
        el.toggleAttribute("data-ushlab", ushlab());
        gsap.to(quti, { scale: ushlab() ? 1.07 : 1, duration: 0.6, ease: "elastic.out(1,0.5)", overwrite: "auto" });
      };

      const yop = () => {
        if (tugadi) return;
        tugadi = true;
        gsap.ticker.remove(chiz);
        tolish.kill();
        try {
          sessionStorage.setItem(KALIT, "1");
        } catch {
          /* sessionStorage yopiq bo‘lsa ham davom etamiz */
        }
        html.removeAttribute("data-intro");
        html.removeAttribute("data-intro-tur");
      };

      const chiqish = () => {
        const r = quti.getBoundingClientRect();
        gsap.set(chiziq, { transformOrigin: `50% ${(r.top + r.height / 2).toFixed(0)}px` });
        gsap
          .timeline({ defaults: { ease: "power3.inOut" }, onComplete: yop })
          .to(S, { a: -90, duration: 0.5, ease: "back.in(1.3)" }, 0.15)
          .to(S, { sc: 1.14, duration: 0.5, ease: "power1.in" }, 0.15)
          .to("[data-yozuv], [data-yoy], [data-nur]", { autoAlpha: 0, duration: 0.28, ease: "power1.out" }, 0.15)
          .call(
            () => {
              gsap.ticker.remove(chiz);
              belgi.style.visibility = "hidden";
              chiziq.style.visibility = "visible";
              el.setAttribute("data-yorildi", "");
            },
            undefined,
            0.66,
          )
          .fromTo(
            chiziq,
            { scaleX: (r.width * 0.08) / 3, scaleY: r.height / window.innerHeight },
            { scaleX: 1, scaleY: 1, duration: 0.34, ease: "expo.out" },
            0.66,
          )
          .to("[data-chap]", { xPercent: -101, duration: 0.8 }, 0.92)
          .to("[data-ong]", { xPercent: 101, duration: 0.8 }, 0.92)
          .to(chiziq, { autoAlpha: 0, duration: 0.26, ease: "power1.out" }, 0.92);
      };

      // Kirish: belgi qirrasi bilan kelib yuzini ochadi.
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .to(S, { a: 18, duration: 0.7, ease: "power2.out" }, 0)
        .to(S, { a: 0, duration: 0.5, ease: "sine.inOut" }, 0.7)
        .to(S, { sc: 1, duration: 0.9, ease: "back.out(1.7)" }, 0)
        .to(S, { o: 1, duration: 0.26, ease: "none" }, 0)
        .fromTo("[data-yoy]", { opacity: 0, "--as": 0.7 }, { opacity: 1, "--as": 1, duration: 1 }, 0.1)
        .fromTo("[data-yozuv] > *", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.09 }, 0.3);
      const tolish = gsap.to(P, { v: 1, duration: DAVOMIYLIK, ease: "none", delay: 0.35, onComplete: chiqish });
      gsap.ticker.add(chiz);

      const pastga = (e: PointerEvent) => {
        if ((e.target as HTMLElement).closest("button")) return;
        bosilgan = true;
        tezlik();
      };
      const yuqoriga = () => {
        bosilgan = false;
        tezlik();
      };
      const yurdi = (e: PointerEvent) => burilish(Math.round((e.clientX / window.innerWidth - 0.5) * 60));
      const tugmaBosildi = (e: KeyboardEvent) => {
        if (e.key === "Escape") return yop();
        if (e.code !== "Space") return;
        e.preventDefault();
        klavish = true;
        tezlik();
      };
      const tugmaQoyildi = () => {
        klavish = false;
        tezlik();
      };
      const otkaz = () => yop();
      const tugma = q<HTMLButtonElement>("button");
      el.addEventListener("pointerdown", pastga);
      window.addEventListener("pointerup", yuqoriga);
      window.addEventListener("pointermove", yurdi, { passive: true });
      window.addEventListener("keydown", tugmaBosildi);
      window.addEventListener("keyup", tugmaQoyildi);
      tugma.addEventListener("click", otkaz);
      tugma.focus({ preventScroll: true });
      // Zaxira: nimadir to‘xtab qolsa ham sahifa ochiladi.
      const zaxira = window.setTimeout(yop, 9000);

      return () => {
        window.clearTimeout(zaxira);
        gsap.ticker.remove(chiz);
        burilish.tween.kill();
        gsap.killTweensOf([S, P, T]);
        el.removeEventListener("pointerdown", pastga);
        window.removeEventListener("pointerup", yuqoriga);
        window.removeEventListener("pointermove", yurdi);
        window.removeEventListener("keydown", tugmaBosildi);
        window.removeEventListener("keyup", tugmaQoyildi);
        tugma.removeEventListener("click", otkaz);
      };
    },
    { scope: root },
  );

  return (
    <div id="zaryad" ref={root} role="dialog" aria-modal="true" aria-label="Sahifa yuklanmoqda">
      <i data-chap aria-hidden="true" className="z-panel left-0" />
      <i data-ong aria-hidden="true" className="z-panel right-0" />
      <i data-nur aria-hidden="true" className="z-glow" />
      <div data-quti className="z-box">
        <svg data-yoy className="z-arc" viewBox="0 0 100 100" aria-hidden="true">
          <circle className="bg" cx="50" cy="50" r="48" pathLength={1} />
          <circle className="fg" cx="50" cy="50" r="48" pathLength={1} />
        </svg>
        <div data-belgi className="z-mark" aria-hidden="true">
          <i className="d" />
          <i className="b" />
          <i className="g" />
        </div>
      </div>
      <div data-yozuv className="z-text">
        <b data-son aria-hidden="true">
          000
        </b>
        <span>Bosib turing: tezroq to‘ladi</span>
      </div>
      <i data-chiziq aria-hidden="true" className="z-line" />
      <button type="button" className="kirish-otkazish">
        <X className="size-4" aria-hidden="true" />
        O‘tkazib yuborish
      </button>
    </div>
  );
}
