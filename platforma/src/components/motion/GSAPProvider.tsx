"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap/registerPlugins";
import { DUR, EASE, STAGGER } from "@/lib/gsap/animationConfig";
import { useGSAPScope } from "@/hooks/useGSAPScope";
import { track, type LandingHodisa } from "@/lib/analytics";

/**
 * Landingning yagona harakat boshqaruvchisi. Bo‘limlar oddiy HTML, harakat esa belgilar orqali so‘raladi:
 *   data-intro      birinchi ekran elementi (loader yopilgach ketma-ket chiqadi)
 *   data-split      sarlavha: qatorlarga bo‘linib, niqob ostidan ko‘tariladi
 *   data-r          bitta element ko‘rinishga kirganda pastdan chiqadi
 *   data-rg > data-ri  guruh: ichidagi elementlar navbat bilan chiqadi
 *   data-count      raqam noldan sanaladi
 *   data-lenta      to‘xtovsiz aylanadigan lenta (skroll tezligiga qarab tezlashadi)
 *   data-par="12"   skrollga bog‘liq yengil siljish (foizda)
 *   data-spin       skroll bilan aylanadigan bezak
 * Hech narsa ekranni ushlab turmaydi (pin yo‘q): harakatlar qisqa va telefonda ham bir xil.
 * «Harakatni kamaytirish» yoqilgan bo‘lsa, hech biri ishlamaydi va kontent joyida turadi.
 */
export function GSAPProvider({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAPScope(root, ({ reduce }) => {
    if (reduce) return;
    const html = document.documentElement;
    const q = gsap.utils.selector(root);

    // --- Birinchi ekran ---
    const kirish = gsap.timeline({ paused: true, defaults: { ease: EASE.nur, duration: DUR.asosiy } });
    const mega = q("[data-mega] > span");
    kirish
      .fromTo(mega, { yPercent: 108 }, { yPercent: 0, duration: 1.05, ease: EASE.kino, stagger: 0.11 }, 0)
      .set(q("[data-mega]"), { autoAlpha: 1 }, 0)
      .fromTo(q("[data-pill]"), { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.9, ease: EASE.kino }, 0.35)
      .fromTo(q("[data-nishon]"), { scale: 0, rotation: -120 }, { scale: 1, rotation: 0, duration: 0.9, ease: "back.out(1.6)" }, 0.6)
      .fromTo(q("[data-intro]:not([data-mega])"), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, stagger: STAGGER.element }, 0.55);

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

    // --- Sarlavhalar ---
    q("[data-split]").forEach((el) => {
      let tween: gsap.core.Tween | undefined;
      gsap.set(el, { autoAlpha: 1 });
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          const oldin = tween?.progress() ?? 0;
          tween = gsap.from(self.lines, { yPercent: 105, duration: 0.95, ease: EASE.kino, stagger: STAGGER.qator, paused: true });
          tween.progress(oldin);
          return tween;
        },
      });
      ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => tween?.play() });
    });

    // --- Yakka elementlar va guruhlar ---
    gsap.set(q("[data-r], [data-ri]"), { autoAlpha: 0, y: 36 });
    ScrollTrigger.batch(q("[data-r]"), {
      start: "top 90%",
      once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: DUR.asosiy, ease: EASE.nur, stagger: STAGGER.element }),
    });
    q("[data-rg]").forEach((g) => {
      ScrollTrigger.create({
        trigger: g,
        start: "top 86%",
        once: true,
        onEnter: () =>
          gsap.to(g.querySelectorAll("[data-ri]"), { autoAlpha: 1, y: 0, duration: DUR.asosiy, ease: EASE.nur, stagger: STAGGER.element }),
      });
    });

    // --- Raqamlar ---
    q("[data-count]").forEach((el) => {
      const son = Number(el.dataset.count);
      const holat = { v: 0 };
      el.textContent = "0";
      ScrollTrigger.create({
        trigger: el,
        start: "top 92%",
        once: true,
        onEnter: () =>
          gsap.to(holat, { v: son, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = String(Math.round(holat.v))) }),
      });
    });

    // --- Lenta ---
    q("[data-lenta]").forEach((el) => {
      const aylanish = gsap.to(el, { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (s) => (s.isActive ? aylanish.resume() : aylanish.pause()),
        onUpdate: (s) => {
          const tezlik = gsap.utils.clamp(1, 5, 1 + Math.abs(s.getVelocity()) / 500);
          gsap.to(aylanish, { timeScale: tezlik, duration: 0.2, overwrite: true });
          gsap.to(aylanish, { timeScale: 1, duration: 0.9, delay: 0.2 });
        },
      });
    });

    // --- Skrollga bog‘liq yengil harakat ---
    q("[data-par]").forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -Number(el.dataset.par) },
        { yPercent: Number(el.dataset.par), ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });
    q("[data-spin]").forEach((el) => {
      gsap.to(el, { rotation: 220, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
    });

    return () => mo?.disconnect();
  });

  useEffect(() => {
    let tirik = true;
    const yangila = () => tirik && ScrollTrigger.refresh();
    document.fonts?.ready.then(yangila);
    window.addEventListener("load", yangila, { once: true });

    // Hodisalar bitta tinglovchi orqali: element yoki ota-onasida `data-event` bo‘lsa, yuboriladi.
    const bosildi = (e: MouseEvent) => {
      const havola = (e.target as HTMLElement).closest("a");
      const el = havola?.closest<HTMLElement>("#kino [data-event]");
      if (el) track(el.dataset.event as LandingHodisa, el.dataset.eventDetail);
    };
    document.addEventListener("click", bosildi);

    // Bo‘lim birinchi marta ko‘ringanda bir martalik hodisa.
    const kuzatuvchi = new IntersectionObserver(
      (yozuvlar) =>
        yozuvlar.forEach((y) => {
          if (!y.isIntersecting) return;
          track("section_view", (y.target as HTMLElement).id);
          kuzatuvchi.unobserve(y.target);
        }),
      { threshold: 0.35 },
    );
    root.current?.querySelectorAll("section[id]").forEach((s) => kuzatuvchi.observe(s));

    return () => {
      tirik = false;
      window.removeEventListener("load", yangila);
      document.removeEventListener("click", bosildi);
      kuzatuvchi.disconnect();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
