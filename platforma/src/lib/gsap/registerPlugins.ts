"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import { EASE } from "./animationConfig";

/**
 * GSAP plaginlari butun ilova uchun bir marta ro‘yxatdan o‘tadi.
 * Faqat real vazifasi bor plaginlar ulangan: ScrollTrigger (skroll sahnalari),
 * SplitText (sarlavhalar), DrawSVG + MotionPath (yo‘l sahnasi), CustomEase (brend egri chiziqlari).
 * Bu modul faqat klient komponentlaridan import qilinadi, serverda GSAP chaqirilmaydi.
 */
let tayyor = false;

export function registerPlugins() {
  if (tayyor || typeof window === "undefined") return;
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin, CustomEase);
  CustomEase.create(EASE.nur, "0.2,0.8,0.2,1");
  CustomEase.create(EASE.kino, "0.3,0,0,1");
  // Telefonda manzil satri yashirinib-chiqqanda sahnalar qayta hisoblanib sakramasin.
  ScrollTrigger.config({ ignoreMobileResize: true });
  tayyor = true;
}

registerPlugins();

export { gsap, ScrollTrigger, SplitText, useGSAP };
