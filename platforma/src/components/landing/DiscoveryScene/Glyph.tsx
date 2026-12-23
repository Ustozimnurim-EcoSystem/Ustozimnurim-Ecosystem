import type { YonalishKaliti } from "../content";

/** Har yo‘nalishning chiziqli belgisi. Chiziqlar `data-chiz` bilan belgilangan: DrawSVG shularni chizadi. */
const CHIZMALAR: Record<YonalishKaliti, React.ReactNode> = {
  frontend: (
    <>
      <rect data-chiz x="8" y="16" width="104" height="72" rx="8" />
      <path data-chiz d="M8 34h104" />
      <path data-chiz d="M44 52 30 62l14 10M76 52l14 10-14 10M65 48 55 76" />
    </>
  ),
  backend: (
    <>
      <ellipse data-chiz cx="60" cy="26" rx="38" ry="12" />
      <path data-chiz d="M22 26v24c0 6.6 17 12 38 12s38-5.4 38-12V26" />
      <path data-chiz d="M22 50v24c0 6.6 17 12 38 12s38-5.4 38-12V50" />
    </>
  ),
  fullstack: (
    <>
      <path data-chiz d="m60 14 46 22-46 22-46-22z" />
      <path data-chiz d="m14 56 46 22 46-22" />
      <path data-chiz d="m14 76 46 22 46-22" />
    </>
  ),
  ai: (
    <>
      <path data-chiz d="M60 12c3 22 8 30 34 36-26 6-31 14-34 36-3-22-8-30-34-36 26-6 31-14 34-36z" />
      <path data-chiz d="M98 14c1 7 3 9 10 11-7 2-9 4-10 11-1-7-3-9-10-11 7-2 9-4 10-11z" />
      <path data-chiz d="M22 76c1 6 2 8 8 9-6 1-7 3-8 9-1-6-2-8-8-9 6-1 7-3 8-9z" />
    </>
  ),
  "ui-ux": (
    <>
      <path data-chiz d="M16 86C30 40 74 26 104 18" />
      <path data-chiz d="M16 86h34M104 18v30" />
      <circle data-chiz cx="16" cy="86" r="6" />
      <circle data-chiz cx="104" cy="18" r="6" />
      <rect data-chiz x="44" y="80" width="12" height="12" />
      <rect data-chiz x="98" y="48" width="12" height="12" />
    </>
  ),
};

export function Glyph({ kalit, className }: { kalit: YonalishKaliti; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 104"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {CHIZMALAR[kalit]}
    </svg>
  );
}
