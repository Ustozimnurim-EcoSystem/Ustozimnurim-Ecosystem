/** Brend bezagi: sakkiz bargli «nur guli». Faqat bezak, ekran o‘quvchiga ko‘rinmaydi. */
export function NurGuli({ className }: { className?: string }) {
  const barglar = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return { cx: 50 + Math.cos(a) * 27, cy: 50 + Math.sin(a) * 27 };
  });
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="nur-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dca1" />
          <stop offset="0.55" stopColor="#e5b454" />
          <stop offset="1" stopColor="#d99b3c" />
        </linearGradient>
      </defs>
      <g fill="url(#nur-g)">
        {barglar.map((b, i) => (
          <circle key={i} cx={b.cx.toFixed(2)} cy={b.cy.toFixed(2)} r="21" />
        ))}
        <circle cx="50" cy="50" r="30" />
      </g>
    </svg>
  );
}

/** To‘rt qirrali uchqun: lenta va yorliqlarda ajratuvchi. */
export function Uchqun({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <path d="M50 0C54 34 66 46 100 50 66 54 54 66 50 100 46 66 34 54 0 50 34 46 46 34 50 0Z" />
    </svg>
  );
}
