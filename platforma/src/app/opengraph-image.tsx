import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "UstozimNurim — Bilim sari birga";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Butun sayt uchun Open Graph rasmi (brend ranglari: ink-950 va gold). */
export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/brend/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 88px",
          background: "radial-gradient(circle at 85% 15%, #2a1f10 0%, #0c0908 45%, #080605 100%)",
          color: "#f5efe6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <img src={logoSrc} width={114} height={120} alt="" />
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, letterSpacing: -2 }}>
            Ustozim<span style={{ color: "#e5b454" }}>Nurim</span>
          </div>
        </div>
        <div style={{ marginTop: 44, fontSize: 54, fontWeight: 700, color: "#ecc877" }}>
          Bilim sari birga
        </div>
        <div style={{ marginTop: 18, fontSize: 34, color: "#cfc6b8", maxWidth: 900 }}>
          O‘zbek tilidagi interaktiv dasturlash platformasi
        </div>
        <div
          style={{
            position: "absolute",
            left: 88,
            right: 88,
            bottom: 56,
            height: 4,
            borderRadius: 4,
            background: "linear-gradient(90deg, #e5b454, rgba(229,180,84,0))",
          }}
        />
      </div>
    ),
    size,
  );
}
