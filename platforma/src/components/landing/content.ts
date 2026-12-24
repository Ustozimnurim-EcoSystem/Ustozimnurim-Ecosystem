/**
 * Landing matnlari. Qoida: bu yerda platformada yo‘q narsa va’da qilinmaydi,
 * raqamlar esa faqat bazadan keladi (page.tsx).
 */
export const QADRIYATLAR = ["Ona tilida", "Amaliyot ustuvor", "Birga o‘rganish", "Aniq yo‘l"] as const;

/** Taqqoslash: chapda odatiy holat, o‘ngda platformada haqiqatan bor narsa. */
export const FARQLAR = [
  { mavzu: "Til", eski: "Darslar ingliz yoki rus tilida", yangi: "Hammasi o‘zbek tilida, sodda tushuntirilgan" },
  { mavzu: "Amaliyot", eski: "Videoni tomosha qilib qolasiz", yangi: "Dars yonida kod maydoni: o‘zingiz yozasiz" },
  { mavzu: "Yo‘l", eski: "Nimadan boshlashni o‘zingiz qidirasiz", yangi: "Yo‘nalish va darslar ketma-ket berilgan" },
  { mavzu: "Hamrohlar", eski: "Savolingiz javobsiz qoladi", yangi: "Munozaralar, duel va Telegram hamjamiyati" },
  { mavzu: "Natija", eski: "Tugatganingizni hech kim bilmaydi", yangi: "Tekshiruv kodi bor sertifikat" },
] as const;

export const SAVOLLAR = [
  {
    savol: "Oldin hech narsa bilmasam ham bo‘ladimi?",
    javob: "Ha. Kurslar boshlang‘ich darajadan boshlanadi, oldindan bilim so‘ralmaydi.",
  },
  {
    savol: "Dars qanday o‘tadi?",
    javob: "Mavzu kichik darslarga bo‘lingan. Har darsning yonida kod maydoni bor: o‘qiysiz, shu zahoti o‘zingiz yozib ko‘rasiz va natijani sahifaning o‘zida ko‘rasiz.",
  },
  {
    savol: "Kompyuterga biror dastur o‘rnatish kerakmi?",
    javob: "Yo‘q. Dars ham, kod maydoni ham brauzerning o‘zida ochiladi.",
  },
  {
    savol: "Sertifikat beriladimi?",
    javob: "Kursning barcha darsini tugatsangiz, tekshiruv kodi bor sertifikat beriladi.",
  },
  {
    savol: "Savolim bo‘lsa, kimdan so‘rayman?",
    javob: "Platformadagi Munozaralar bo‘limida yoki Telegramdagi @ustozimnurimco suhbatida so‘raysiz.",
  },
  {
    savol: "Qanday boshlayman?",
    javob: "Ro‘yxatdan o‘tasiz, yo‘nalishni tanlaysiz va birinchi darsni ochasiz. Qolgani qadam-baqadam.",
  },
] as const;

export const SHUBHALAR = [
  {
    savol: "Kech emasmi?",
    javob: "Kurslar boshlang‘ich darajadan boshlanadi. Oldindan bilim so‘ralmaydi.",
  },
  {
    savol: "Menga to‘g‘ri kelarmikan?",
    javob: "Buni o‘qib emas, sinab bilasiz. Dars brauzerning o‘zida ochiladi, kodni shu yerda yozasiz.",
  },
  {
    savol: "Nimadan boshlayman?",
    javob: "Yo‘nalishni tanlaysiz va birinchi darsni ochasiz. Qolgani qadam-baqadam.",
  },
] as const;

export type YonalishKaliti = "frontend" | "backend" | "fullstack" | "ai" | "ui-ux";

export type YonalishMatni = {
  kalit: YonalishKaliti;
  nom: string;
  shior: string;
  tavsif: string;
  /** Platformada shu slug bilan yo‘nalish bor bo‘lsa, kurslari bazadan olinadi. */
  slug: string | null;
  /** Yo‘nalish hali ochilmagan bo‘lsa, shu halol izoh ko‘rsatiladi. */
  ochilmagan?: { izoh: string; havola: string; havolaMatni: string };
};

export const YONALISHLAR: YonalishMatni[] = [
  {
    kalit: "frontend",
    nom: "Frontend",
    shior: "Ko‘rinadigan qism",
    tavsif: "Sahifa, tugma, harakat: odam ko‘radigan va bosadigan hamma narsa.",
    slug: "frontend",
  },
  {
    kalit: "backend",
    nom: "Backend",
    shior: "Ko‘rinmaydigan qism",
    tavsif: "Server, ma’lumot va mantiq: ilovani ichkaridan yurgizadigan kuch.",
    slug: "backend",
  },
  {
    kalit: "fullstack",
    nom: "Fullstack",
    shior: "Ikkisi birga",
    tavsif: "G‘oyani boshidan oxirigacha o‘zingiz qura olish.",
    slug: null,
    ochilmagan: {
      izoh: "Alohida yo‘nalish hali ochilmagan. Hozir bu yo‘l Frontend va Backend kurslaridan yig‘iladi.",
      havola: "/yonalishlar",
      havolaMatni: "Yo‘nalishlarni ko‘rish",
    },
  },
  {
    kalit: "ai",
    nom: "Sun’iy intellekt",
    shior: "Yangi til",
    tavsif: "AI bilan ishlash va uni o‘z ishingizga xizmat qildirish.",
    slug: null,
    ochilmagan: {
      izoh: "Bu yo‘nalishda kurs hali yo‘q. AI haqidagi yozuvlar ustoz kanalida chiqadi.",
      havola: "https://t.me/ustozimnurim",
      havolaMatni: "@ustozimnurim",
    },
  },
  {
    kalit: "ui-ux",
    nom: "UI/UX dizayn",
    shior: "Qulaylik san’ati",
    tavsif: "Rang, matn, bo‘sh joy: interfeysni tushunarli va chiroyli qilish.",
    slug: "ui-ux",
  },
];

export const BEKATLAR = [
  {
    nom: "Bilim",
    sarlavha: "Qisqa dars",
    matn: "Mavzu kichik bo‘laklarga bo‘lingan. Bitta dars, bitta fikr.",
  },
  {
    nom: "Mashq",
    sarlavha: "Kodni o‘zingiz yozasiz",
    matn: "Darsning yonida kod maydoni bor. Yozasiz, natija shu sahifada ko‘rinadi.",
  },
  {
    nom: "Sinov",
    sarlavha: "Vazifa va duel",
    matn: "Vazifalarni topshirasiz, duelda boshqa o‘quvchi bilan bilim sinashasiz.",
  },
  {
    nom: "Loyiha",
    sarlavha: "O‘z ishingiz",
    matn: "Loyihangizni hamjamiyatga qo‘yasiz, boshqalar ko‘radi va qo‘shiladi.",
  },
  {
    nom: "Natija",
    sarlavha: "Sertifikat",
    matn: "Kursning barcha darsini tugatsangiz, tekshiruv kodi bor sertifikat beriladi.",
  },
] as const;

export const MAKONLAR = [
  { nom: "Munozaralar", izoh: "Savol bering, javob bering", href: "/hamjamiyat" },
  { nom: "Loyihalar", izoh: "Ishingizni ko‘rsating, jamoa toping", href: "/hamjamiyat/loyihalar" },
  { nom: "Tadbirlar", izoh: "Uchrashuv va jonli darslar", href: "/tadbirlar" },
  { nom: "Lahzalar", izoh: "Kichik yutuqlar ham sanaladi", href: "/lahzalar" },
] as const;

export const KANALLAR = [
  { nom: "@ustozimnurimco", izoh: "Suhbat", href: "https://t.me/ustozimnurimco" },
  { nom: "@ustozimnurim", izoh: "Ustoz kanali", href: "https://t.me/ustozimnurim" },
  { nom: "@sahifalarustozimnurim", izoh: "Kitob va viktorina", href: "https://t.me/sahifalarustozimnurim" },
  { nom: "@ustozimnurimbot", izoh: "Bot", href: "https://t.me/ustozimnurimbot" },
] as const;

export type KursQisqa = { slug: string; nom: string; yonalish_slug: string; darslar_soni: number };

export type LandingMalumoti = {
  /** Baza ulanganmi. Ulanmagan bo‘lsa, kurs soni haqida hech narsa deyilmaydi. */
  bazaBor: boolean;
  kurslar: KursQisqa[];
  statistika: { izoh: string; son: number }[];
};
