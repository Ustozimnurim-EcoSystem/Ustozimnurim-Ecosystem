import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { YonalishlarBolimi } from "@/components/home/yonalishlar-bolimi";
import { InteraktivPreview } from "@/components/home/interaktiv-preview";
import { StatistikaBolimi } from "@/components/home/statistika-bolimi";
import { YakuniyCta } from "@/components/home/yakuniy-cta";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

export default function BoshSahifa() {
  return (
    <>
      <Hero />
      <YonalishlarBolimi />
      <InteraktivPreview />
      <StatistikaBolimi />
      <YakuniyCta />
    </>
  );
}
