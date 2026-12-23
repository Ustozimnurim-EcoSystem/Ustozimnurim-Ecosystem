import { GSAPProvider } from "@/components/motion/GSAPProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { AwakeningScene } from "./AwakeningScene";
import { CommunityScene } from "./CommunityScene";
import { DiscoveryScene } from "./DiscoveryScene";
import { FinalCTA } from "./FinalCTA";
import { HeroScene } from "./HeroScene";
import { JourneyScene } from "./JourneyScene";
import { TransformationScene } from "./TransformationScene";
import { ZaryadLoader } from "./ZaryadLoader";
import type { LandingMalumoti } from "./content";

/**
 * Yetti pardali hikoya. Tartib muhim: ScrollTrigger sahnalari yuqoridan pastga yaratiladi
 * (pin oraliqlari to‘g‘ri hisoblanishi uchun), ScrollProgress esa eng oxirida turadi.
 *
 * Skript animatsiya ishlashidan oldin `kino-anim` sinfini qo‘yadi: shunda kirish elementlari
 * birinchi kadrdan yashirin bo‘ladi (miltillash yo‘q), JS o‘chiq yoki harakat kamaytirilgan
 * bo‘lsa esa hammasi oddiy ko‘rinib turadi.
 */
export function KinematikLanding({ malumot }: { malumot: LandingMalumoti }) {
  return (
    <div id="kino" className="kino">
      <script
        dangerouslySetInnerHTML={{
          __html:
            "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.getElementById('kino').classList.add('kino-anim')",
        }}
      />
      <ZaryadLoader />
      <GSAPProvider>
        <HeroScene />
        <AwakeningScene />
        <DiscoveryScene kurslar={malumot.kurslar} bazaBor={malumot.bazaBor} />
        <JourneyScene />
        <CommunityScene statistika={malumot.statistika} />
        <TransformationScene />
        <FinalCTA />
        <ScrollProgress rootSelector="#kino" />
      </GSAPProvider>
    </div>
  );
}
