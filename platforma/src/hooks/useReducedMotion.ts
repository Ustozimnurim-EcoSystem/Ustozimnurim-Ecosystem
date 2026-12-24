"use client";

import { useSyncExternalStore } from "react";
import { MEDIA } from "@/lib/gsap/scrollConfig";

function obuna(sorov: string) {
  return (xabar: () => void) => {
    const mq = window.matchMedia(sorov);
    mq.addEventListener("change", xabar);
    return () => mq.removeEventListener("change", xabar);
  };
}

/** Media so‘rovi holati. Serverda va birinchi chizishda `false`, shuning uchun hidratsiya buzilmaydi. */
export function useMedia(sorov: string) {
  return useSyncExternalStore(
    obuna(sorov),
    () => window.matchMedia(sorov).matches,
    () => false,
  );
}

export const useReducedMotion = () => useMedia(MEDIA.reduce);
export const useDesktopMotion = () => useMedia(MEDIA.desktop);
