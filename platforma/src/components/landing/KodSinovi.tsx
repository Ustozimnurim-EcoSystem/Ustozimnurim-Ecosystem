"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";

const BOSHLANGICH_KOD = `function salomlash(ism) {
  return "Salom, " + ism + "!";
}

console.log(salomlash("Nurim"));`;

type Natija = { xato: boolean; qatorlar: string[] } | null;

/** Namuna kod maydoni: mehmon yozgan kod brauzerning o‘zida ishlaydi, hech narsa serverga ketmaydi. */
export function KodSinovi() {
  const [kod, setKod] = useState(BOSHLANGICH_KOD);
  const [natija, setNatija] = useState<Natija>(null);

  function ishgaTushir() {
    const qatorlar: string[] = [];
    const soxtaConsole = {
      log: (...a: unknown[]) =>
        qatorlar.push(a.map((x) => (typeof x === "string" ? x : JSON.stringify(x))).join(" ")),
    };
    try {
      new Function("console", kod)(soxtaConsole);
      setNatija({ xato: false, qatorlar: qatorlar.length ? qatorlar : ["(natija bo‘sh)"] });
    } catch (e) {
      setNatija({ xato: true, qatorlar: [e instanceof Error ? e.message : "Noma’lum xato"] });
    }
  }

  return (
    <div className="overflow-hidden rounded-[1.6rem] bg-[#15100c] text-[#fbf7ef] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.55)]">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-xs text-[#f1e2c3]">dars.js</span>
      </div>
      <label htmlFor="kod-sinovi" className="sr-only">
        Namuna kod maydoni
      </label>
      <textarea
        id="kod-sinovi"
        value={kod}
        onChange={(e) => setKod(e.target.value)}
        spellCheck={false}
        rows={7}
        className="block w-full resize-none bg-transparent px-5 py-4 font-mono text-[0.88rem] leading-relaxed text-[#f1e2c3] outline-none focus-visible:bg-white/5"
      />
      <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
        <button
          type="button"
          onClick={() => {
            setKod(BOSHLANGICH_KOD);
            setNatija(null);
          }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-white/70 hover:text-white"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Tiklash
        </button>
        <button type="button" onClick={ishgaTushir} className="y-btn y-btn-gold !min-h-11 !px-5 !text-sm">
          Ishga tushirish
          <Play className="size-3.5 fill-current" aria-hidden="true" />
        </button>
      </div>
      <div role="status" aria-live="polite" className="min-h-[4.6rem] border-t border-white/10 bg-black/30 px-5 py-4">
        <p className="mb-1.5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-white/50">Natija</p>
        <pre className={`overflow-x-auto font-mono text-[0.86rem] leading-relaxed ${natija?.xato ? "text-[#ff8f87]" : "text-[#f3dca1]"}`}>
          {natija ? natija.qatorlar.join("\n") : "Tugmani bosing"}
        </pre>
      </div>
    </div>
  );
}
