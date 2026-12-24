"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap/registerPlugins";
import { MEDIA, type Sharoit } from "@/lib/gsap/scrollConfig";

/**
 * Sahna uchun yagona kirish nuqtasi: useGSAP (avtomatik tozalash) + matchMedia
 * (kompyuter, telefon, kam harakat). Selektorlar faqat `scope` ichida ishlaydi,
 * komponent o‘chganda yoki shart o‘zgarganda barcha tween va ScrollTrigger qaytariladi.
 */
export function useGSAPScope(
  scope: RefObject<HTMLElement | null>,
  sahna: (sharoit: Sharoit) => void | (() => void),
  bogliqliklar: unknown[] = [],
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia(scope);
      mm.add(MEDIA, (ctx) => sahna(ctx.conditions as Sharoit));
      return () => mm.revert();
    },
    { scope, dependencies: bogliqliklar, revertOnUpdate: true },
  );
}
