import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { GSAPProvider } from "@/components/motion/GSAPProvider";
import { KodSinovi } from "./KodSinovi";
import { NurGuli, Uchqun } from "./Nur";
import { ZaryadLoader } from "./ZaryadLoader";
import {
  BEKATLAR,
  FARQLAR,
  KANALLAR,
  MAKONLAR,
  QADRIYATLAR,
  SAVOLLAR,
  YONALISHLAR,
  type LandingMalumoti,
} from "./content";

const ikki = (n: number) => String(n).padStart(2, "0");

function Yorliq({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <p className="y-eyebrow" data-r>
      <b>{ikki(n)}</b>
      <span aria-hidden="true">—</span>
      {children}
    </p>
  );
}

/**
 * Bosh sahifa (mehmon uchun). Tuzilish: ulkan sarlavhali birinchi ekran, yo‘nalishlar lentasi,
 * so‘ng raqamlangan bo‘limlar. Har bo‘lim bitta savolga javob beradi va haqiqiy ma’lumotga tayanadi:
 * kurs nomlari va sonlar bazadan keladi, yo‘q narsa ko‘rsatilmaydi.
 */
export function YorqinLanding({ malumot }: { malumot: LandingMalumoti }) {
  const lenta = [
    ...YONALISHLAR.filter((y) => y.slug).map((y) => y.nom),
    ...malumot.kurslar.map((k) => k.nom),
  ];
  const lentaMatni = lenta.length >= 4 ? lenta : [...lenta, "O‘zbek tilida", "Kod maydoni", "Duel", "Sertifikat"];

  return (
    <div id="kino" className="yl">
      <script
        dangerouslySetInnerHTML={{
          __html:
            "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.getElementById('kino').classList.add('kino-anim')",
        }}
      />
      <ZaryadLoader />
      <GSAPProvider>
        {/* ------------------------------------------------ Birinchi ekran */}
        <section id="boshi" aria-labelledby="y-boshi" className="relative isolate pt-8 sm:pt-12">
          <div className="y-hero-glow" aria-hidden="true" />
          <Container>
            <h1 id="y-boshi" className="y-mega" data-mega data-intro>
              <span className="y-mask">
                <span className="block">
                  Birinchi
                  <span className="y-hero-pill" data-pill aria-hidden="true">
                    <Image src="/kino/dars.webp" alt="" fill sizes="(min-width: 640px) 22vw, 1px" priority data-par="8" className="scale-125" />
                  </span>
                </span>
              </span>
              <span className="y-mask">
                <span className="block">
                  qadam
                  <span className="y-badge" data-nishon aria-hidden="true">
                    <div data-spin>
                      <NurGuli />
                    </div>
                    <b>
                      Ro‘yxat
                      <br />
                      ochiq
                    </b>
                  </span>
                </span>
              </span>
            </h1>

            <div className="mt-6 grid gap-8 sm:mt-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="y-script" data-intro>
                  dasturchi bo‘lish yo‘lida
                </p>
                <p className="y-mute mt-4 max-w-xl text-pretty text-[1.05rem] leading-relaxed sm:text-lg" data-intro>
                  O‘zbek tilidagi interaktiv dasturlash platformasi. Qisqa dars o‘qiysiz, kodni shu sahifaning
                  o‘zida yozasiz, natijani darhol ko‘rasiz.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row" data-intro data-event="hero_cta_click">
                <Link href="/royxatdan-otish" className="y-btn y-btn-gold">
                  Ro‘yxatdan o‘tish
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link href="/kurslar" className="y-btn y-btn-line">
                  Kurslarni ko‘rish
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Telefonda rasm sarlavha ichida emas, alohida keng blok bo‘lib turadi. */}
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[1.6rem] bg-[#15100c] sm:hidden" data-intro>
              <Image src="/kino/dars.webp" alt="Nurlee noutbuk oldida dars qilmoqda" fill sizes="100vw" priority className="object-cover" />
            </div>
          </Container>

          <div className="mt-10 sm:mt-14" aria-hidden="true" data-intro>
            <div className="y-pastel -rotate-[1.2deg] scale-x-[1.02] overflow-hidden py-3.5 sm:py-4">
            <div className="y-lenta" data-lenta>
              {[0, 1].map((nusxa) => (
                <div key={nusxa}>
                  {[...lentaMatni, ...lentaMatni].map((s, i) => (
                    <span key={i}>
                      {s}
                      <Uchqun />
                    </span>
                  ))}
                </div>
              ))}
            </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 01 Maqsad */}
        <section id="maqsad" aria-labelledby="y-maqsad" className="y-sec">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-16">
              <div>
                <Yorliq n={1}>Maqsad</Yorliq>
                <h2 id="y-maqsad" className="y-h2 mt-5" data-split>
                  Til to‘sig‘i sabab yo‘lda to‘xtab qolgan har bir o‘quvchiga <span className="y-acc">aniq yo‘l</span>{" "}
                  ko‘rsatish.
                </h2>
                <p className="y-mute mt-6 max-w-xl text-pretty text-lg leading-relaxed" data-r>
                  Murakkab tushunchalar ona tilida, sodda bayon qilinadi. Har dars kod yozish bilan tugaydi, shuning
                  uchun bilim qo‘lda qoladi.
                </p>
              </div>
              <figure className="relative mx-auto w-full max-w-sm" data-r>
                <div className="y-ink aspect-[4/5]">
                  <Image
                    src="/kino/nurlee.webp"
                    alt="Nurlee: qo‘lida nur taralayotgan ochiq kitob"
                    fill
                    sizes="(min-width: 1024px) 28vw, 80vw"
                    className="object-contain object-bottom p-6 pb-0"
                    data-par="-6"
                  />
                </div>
                <figcaption className="absolute bottom-5 left-6 text-[#fbf7ef]">
                  <span className="block text-2xl font-black tracking-tight">Nurlee</span>
                  <span className="text-sm text-white/70">yo‘ldagi hamrohingiz</span>
                </figcaption>
                <span className="absolute -left-7 -top-7 block size-20 sm:size-24" data-spin aria-hidden="true">
                  <NurGuli />
                </span>
              </figure>
            </div>

            <ul className="mt-12 flex flex-wrap gap-2.5" data-rg>
              {QADRIYATLAR.map((q, i) => (
                <li key={q} className="y-pill" data-ri>
                  <i>{ikki(i + 1)}</i>
                  {q}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* ------------------------------------------------ 02 Yo‘nalishlar */}
        <section id="yonalishlar" aria-labelledby="y-yon" className="y-sec !pt-0">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Yorliq n={2}>Yo‘nalishlar</Yorliq>
                <h2 id="y-yon" className="y-h2 mt-5" data-split>
                  Nimalarni o‘rganasiz?
                </h2>
              </div>
              <p className="y-mute max-w-sm text-pretty leading-relaxed" data-r>
                Hammasi bir vaqtda ochilmagan. Qaysi biri bugun ochiq, qaysi biri hali yo‘lda ekanini yashirmaymiz.
              </p>
            </div>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" data-rg data-event="learning_path_select">
              {YONALISHLAR.map((y, i) => {
                const kurslar = y.slug ? malumot.kurslar.filter((k) => k.yonalish_slug === y.slug) : [];
                const ochiq = Boolean(y.slug) && !y.ochilmagan;
                const href = ochiq ? `/yonalishlar/${y.slug}` : (y.ochilmagan?.havola ?? "/yonalishlar");
                const tashqi = href.startsWith("http");
                return (
                  <li key={y.kalit} data-ri data-event-detail={y.kalit}>
                    <Link
                      href={href}
                      {...(tashqi ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`y-yon h-full ${ochiq ? "y-ink" : "y-card"}`}
                    >
                      <div className="flex items-start justify-between">
                        <span className="y-eyebrow !text-current opacity-80">{y.shior}</span>
                        <span className="y-yon-raqam" aria-hidden="true">
                          {ikki(i + 1)}
                        </span>
                      </div>
                      <div className="mt-auto">
                        <h3 className="text-[1.65rem] font-black leading-tight tracking-tight">{y.nom}</h3>
                        <p className="y-mute mt-2 text-[0.93rem] leading-relaxed">{y.tavsif}</p>
                        {ochiq && kurslar.length > 0 ? (
                          <ul className="mt-4 space-y-1.5 border-t border-white/15 pt-4 text-sm">
                            {kurslar.map((k) => (
                              <li key={k.slug} className="flex justify-between gap-3">
                                <span className="font-bold">{k.nom}</span>
                                <span className="shrink-0 font-mono text-xs text-white/60">{k.darslar_soni} dars</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                        {y.ochilmagan ? (
                          <p className="mt-4 border-t border-[var(--y-line)] pt-4 text-sm leading-relaxed">
                            <span className="y-eyebrow y-acc mb-1.5 !flex">Hali ochilmagan</span>
                            <span className="y-mute">{y.ochilmagan.izoh}</span>
                          </p>
                        ) : null}
                        <span className="mt-5 inline-flex items-center gap-2.5 text-sm font-extrabold">
                          {ochiq ? "Yo‘nalishni ochish" : y.ochilmagan?.havolaMatni}
                          <span className="y-dot !w-8">
                            <ArrowRight className="size-3.5" aria-hidden="true" />
                          </span>
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>

        {/* ------------------------------------------------ 03 Qanday o‘qiysiz */}
        <section id="qanday" aria-labelledby="y-qanday" className="y-sec !pt-0">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <Yorliq n={3}>Yondashuv</Yorliq>
                <p className="y-script mt-5" data-r>
                  O‘qish qanday kechadi?
                </p>
                <h2 id="y-qanday" className="y-h2 mt-1" data-split>
                  5 qadam
                </h2>
                <p className="y-mute mt-5 max-w-sm text-pretty leading-relaxed" data-r>
                  Har kurs xil yo‘ldan o‘tadi. Beshta qadam, har birida qo‘lingiz ishlaydi.
                </p>
                <span className="mt-8 hidden size-24 lg:block" data-spin aria-hidden="true">
                  <NurGuli />
                </span>
              </div>
              <ol data-rg>
                {BEKATLAR.map((b, i) => (
                  <li key={b.nom} className="y-row" data-ri>
                    <span className="y-num" aria-hidden="true">
                      {ikki(i + 1)}
                    </span>
                    <div className="grid gap-1 sm:grid-cols-[0.9fr_1.1fr] sm:items-center sm:gap-6">
                      <h3 className="text-xl font-black leading-snug tracking-tight sm:text-[1.4rem]">{b.sarlavha}</h3>
                      <p className="y-mute text-[0.95rem] leading-relaxed">{b.matn}</p>
                    </div>
                    <span className="y-eyebrow hidden sm:inline-flex">{b.nom}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------ 04 Sinab ko‘ring */}
        <section id="sinov" aria-labelledby="y-sinov" className="y-sec !pt-0">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
              <div>
                <Yorliq n={4}>Amaliyot</Yorliq>
                <h2 id="y-sinov" className="y-h2 mt-5" data-split>
                  Hoziroq sinab ko‘ring
                </h2>
                <p className="y-script mt-2" data-r>
                  hech narsa o‘rnatmasdan
                </p>
                <p className="y-mute mt-5 max-w-md text-pretty text-lg leading-relaxed" data-r>
                  Bu darsdagi kod maydonining kichik nusxasi. Ismni o‘zgartiring, tugmani bosing va natijani
                  ko‘ring. Darslarda ham xuddi shunday ishlaysiz.
                </p>
              </div>
              <div data-r>
                <KodSinovi />
              </div>
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------ 05 Farq */}
        <section id="farq" aria-labelledby="y-farq" className="y-sec !pt-0">
          <Container>
            <Yorliq n={5}>Farq</Yorliq>
            <p className="y-script mt-5" data-r>
              Nega aynan
            </p>
            <h2 id="y-farq" className="y-h2 mt-1" data-split>
              UstozimNurim
            </h2>

            <div className="mt-10 grid gap-3 lg:grid-cols-[0.5fr_1fr_1.15fr] lg:gap-0" role="table" aria-label="Odatiy o‘rganish va UstozimNurim taqqoslanishi" data-rg>
              <div className="hidden lg:contents" role="row">
                <span role="columnheader" />
                <span role="columnheader" className="y-eyebrow px-5 pb-4">
                  Odatda
                </span>
                <span role="columnheader" className="y-pastel y-eyebrow !flex rounded-t-[1.4rem] px-6 pb-4 pt-5 !text-[#1b1410]">
                  <Uchqun className="size-3 fill-[#b87d2c]" />
                  UstozimNurim
                </span>
              </div>
              {FARQLAR.map((f, i) => (
                <div key={f.mavzu} className="y-card grid gap-2 p-5 lg:contents" role="row" data-ri>
                  <span role="rowheader" className="font-black lg:border-t lg:border-[var(--y-line)] lg:py-5">
                    {f.mavzu}
                  </span>
                  <span role="cell" className="y-eski lg:border-t lg:border-[var(--y-line)] lg:px-5 lg:py-5">
                    {f.eski}
                  </span>
                  <span
                    role="cell"
                    className={`y-pastel rounded-2xl px-4 py-3 font-bold lg:rounded-none lg:border-t lg:border-black/10 lg:px-6 lg:py-5 ${
                      i === FARQLAR.length - 1 ? "lg:!rounded-b-[1.4rem]" : ""
                    }`}
                  >
                    {f.yangi}
                  </span>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------ 06 Raqamlar (faqat bazadan, bo‘lmasa chiqmaydi) */}
        {malumot.statistika.length > 0 ? (
          <section id="raqamlar" aria-labelledby="y-raqam" className="y-sec !pt-0">
            <Container>
              <Yorliq n={6}>Bugungi holat</Yorliq>
              <p className="y-script mt-5" data-r>
                Raqamlar bazadan,
              </p>
              <h2 id="y-raqam" className="y-h2 mt-1" data-split>
                o‘ylab topilmagan
              </h2>
              <dl className="mt-10 grid gap-x-8 gap-y-10 border-t border-[var(--y-line)] pt-10 sm:grid-cols-3" data-rg>
                {malumot.statistika.map((s) => (
                  <div key={s.izoh} className="y-stat" data-ri>
                    <dd>
                      <b>
                        <span data-count={s.son}>{s.son}</span>
                        <sup aria-hidden="true">✦</sup>
                      </b>
                    </dd>
                    <dt className="mt-3 text-lg font-extrabold">{s.izoh}</dt>
                  </div>
                ))}
              </dl>
            </Container>
          </section>
        ) : null}

        {/* ------------------------------------------------ 07 Hamjamiyat */}
        <section id="hamjamiyat" aria-labelledby="y-ham" className="y-sec !pt-0">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <Yorliq n={7}>Hamjamiyat</Yorliq>
                <h2 id="y-ham" className="y-h2 mt-5" data-split>
                  Bu yo‘lda yolg‘iz emassiz
                </h2>
                <p className="y-script mt-2 !text-[clamp(1.9rem,4.4vw,3.6rem)]" data-r>
                  birgamiz!
                </p>
              </div>
              <p className="y-mute max-w-md text-pretty leading-relaxed" data-r>
                Savol bergan ham, javob bergan ham shu yerda. Kimdir sizdan bir qadam oldinda, kimdir bir qadam
                ortda. Ikkalasi ham kerak.
              </p>
            </div>

            <ul className="mt-10 grid border-t border-[var(--y-line)] sm:grid-cols-2 lg:grid-cols-4" data-rg data-event="community_cta_click">
              {MAKONLAR.map((m, i) => (
                <li key={m.nom} data-ri className="border-b border-[var(--y-line)] sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0">
                  <Link href={m.href} className="group relative block overflow-hidden p-6 sm:p-7">
                    <span className="y-yon-raqam absolute -top-1 right-3 !opacity-[0.09]" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="y-dot mb-10 group-hover:!bg-[var(--y-gold)] group-hover:!text-[#15100c]">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-2xl font-black tracking-tight">{m.nom}</h3>
                    <p className="y-mute mt-1.5 text-[0.95rem]">{m.izoh}</p>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-2.5" data-rg data-event="community_cta_click">
              <span className="y-eyebrow mr-2" data-ri>
                Telegramda
              </span>
              {KANALLAR.map((k) => (
                <a key={k.nom} href={k.href} target="_blank" rel="noopener noreferrer" className="y-pill hover:border-[var(--y-gold)]" data-ri>
                  {k.nom}
                  <i>{k.izoh}</i>
                </a>
              ))}
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------ 08 Savol-javob + taklif */}
        <section id="savollar" aria-labelledby="y-savol" className="y-sec !pt-0">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div>
                <Yorliq n={8}>Savol-javob</Yorliq>
                <h2 id="y-savol" className="y-h2 mt-5" data-split>
                  Ko‘p beriladigan
                </h2>
                <p className="y-script mt-1" data-r>
                  savollar
                </p>
                <div className="y-faq mt-8" data-rg>
                  {SAVOLLAR.map((s, i) => (
                    <details key={s.savol} data-ri open={i === 0}>
                      <summary>
                        <span className="font-mono text-xs y-acc">{ikki(i + 1)}</span>
                        {s.savol}
                        <span className="y-dot !w-9">
                          <Plus className="size-4" aria-hidden="true" />
                        </span>
                      </summary>
                      <p>{s.javob}</p>
                    </details>
                  ))}
                </div>
              </div>

              <div id="taklif" className="y-ink flex flex-col p-7 sm:p-10 lg:sticky lg:top-28 lg:self-start" data-r data-event="registration_start">
                <span className="absolute -right-8 -top-8 block size-36 opacity-90" data-spin aria-hidden="true">
                  <NurGuli />
                </span>
                <p className="y-eyebrow !text-white/70">Boshlash</p>
                <h2 className="mt-4 max-w-[13ch] text-[clamp(2rem,4vw,3.1rem)] font-black leading-[1.02] tracking-tight">
                  Birinchi darsni bugun oching
                </h2>
                <p className="y-mute mt-4 max-w-sm leading-relaxed">
                  Ro‘yxatdan o‘tish bepul. Yo‘nalishni keyingi qadamda tanlaysiz.
                </p>
                <div className="relative mt-6 flex items-end justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <Link href="/royxatdan-otish" className="y-btn y-btn-gold">
                      Ro‘yxatdan o‘tish
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <Link href="/yonalishlar" className="y-btn y-btn-line">
                      Avval yo‘nalishlarni ko‘rish
                    </Link>
                    <p className="text-sm text-white/70">
                      Hisobingiz bormi?{" "}
                      <Link href="/kirish" className="font-bold text-[#f3dca1] underline-offset-4 hover:underline">
                        Kirish
                      </Link>
                    </p>
                  </div>
                  <Image
                    src="/kino/taklif.webp"
                    alt="Nurlee qo‘l silkitib taklif qilmoqda"
                    width={303}
                    height={424}
                    sizes="140px"
                    className="-mb-7 hidden w-32 shrink-0 sm:-mb-10 sm:block"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>
      </GSAPProvider>
    </div>
  );
}
