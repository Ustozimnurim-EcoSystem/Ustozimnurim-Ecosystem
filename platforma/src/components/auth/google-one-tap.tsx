"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { supabaseBrauzer } from "@/lib/supabase/client";
import { xavfsizIchkiManzil } from "@/lib/profil-toldirish";

type GoogleCredential = { credential: string };

type GoogleId = {
  initialize(opts: {
    client_id: string;
    callback: (r: GoogleCredential) => void;
    nonce?: string;
    auto_select?: boolean;
    cancel_on_tap_outside?: boolean;
    itp_support?: boolean;
    use_fedcm_for_prompt?: boolean;
    context?: "signin" | "signup" | "use";
  }): void;
  prompt(): void;
  cancel(): void;
};

declare global {
  interface Window {
    google?: { accounts: { id: GoogleId } };
  }
}

// Ommaviy Web client ID (Supabase Google provayderidagi bilan bir xil) — maxfiy emas.
const CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ??
  "1093183028742-2v1d489ejnsab16cv5e0b8g9rsm59pmt.apps.googleusercontent.com";
const SKRIPT = "https://accounts.google.com/gsi/client";
// Chiqishdan keyin shu seansda One Tap qayta chiqmasligi uchun (chiqish sahifasi o‘rnatadi).
const ORALIQ_KALIT = "un:onetap-yopildi";

function skriptniYukla(): Promise<void> {
  if (window.google?.accounts?.id) return Promise.resolve();
  return new Promise((resolve, reject) => {
    let s = document.querySelector<HTMLScriptElement>(`script[src="${SKRIPT}"]`);
    if (!s) {
      s = document.createElement("script");
      s.src = SKRIPT;
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
    }
    s.addEventListener("load", () => resolve(), { once: true });
    s.addEventListener("error", () => reject(new Error("gsi")), { once: true });
  });
}

/** Supabase uchun xom nonce va Google uchun uning SHA-256 xeshi. */
async function nonceJufti() {
  const xom = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))));
  const bayt = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(xom));
  const xesh = Array.from(new Uint8Array(bayt))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return { xom, xesh };
}

/**
 * Google One Tap: kirmagan foydalanuvchiga sahifa burchagida
 * "… sifatida davom etish" oynasini ko‘rsatadi. Bir bosishda Supabase sessiyasi ochiladi.
 */
export function GoogleOneTap() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!CLIENT_ID) return;
    if (pathname.startsWith("/auth") || pathname.startsWith("/parol")) return;
    try {
      if (new URLSearchParams(window.location.search).has("chiqdi")) {
        sessionStorage.setItem(ORALIQ_KALIT, "1");
      }
      if (sessionStorage.getItem(ORALIQ_KALIT) === "1") return;
    } catch {
      /* sessionStorage yo‘q — davom etamiz */
    }
    const supabase = supabaseBrauzer();
    if (!supabase) return;

    let bekor = false;
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (data.session || bekor) return;

        const [{ xom, xesh }] = await Promise.all([nonceJufti(), skriptniYukla()]);
        if (bekor || !window.google) return;

        const gid = window.google.accounts.id;
        gid.initialize({
          client_id: CLIENT_ID,
          nonce: xesh,
          auto_select: false,
          cancel_on_tap_outside: false,
          itp_support: true,
          use_fedcm_for_prompt: true,
          context: "signin",
          callback: async ({ credential }) => {
            const { error } = await supabase.auth.signInWithIdToken({
              provider: "google",
              token: credential,
              nonce: xom,
            });
            if (error) {
              router.push("/kirish?xato=oauth");
              return;
            }
            const {
              data: { user },
            } = await supabase.auth.getUser();
            const { data: profil } = user
              ? await supabase
                  .from("profillar")
                  .select("profil_toldirilgan")
                  .eq("id", user.id)
                  .maybeSingle()
              : { data: null };

            if (!profil?.profil_toldirilgan) {
              router.push("/profil/toldirish");
            } else if (pathname === "/kirish" || pathname === "/royxatdan-otish" || pathname === "/") {
              const keyin = new URLSearchParams(window.location.search).get("keyin");
              router.push(keyin ? xavfsizIchkiManzil(keyin) : "/panel");
            }
            router.refresh();
          },
        });
        gid.prompt();
      } catch {
        /* One Tap ixtiyoriy: skript yuklanmasa oddiy tugmalar baribir ishlaydi */
      }
    })();

    return () => {
      bekor = true;
      window.google?.accounts.id.cancel();
    };
    // Faqat birinchi ochilishda — har sahifa o‘tishida qayta chiqmasin.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
