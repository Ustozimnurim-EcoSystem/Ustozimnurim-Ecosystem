import type { NextConfig } from "next";

/** Barcha sahifalar uchun xavfsizlik sarlavhalari. */
const XAVFSIZLIK_SARLAVHALARI = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    // Xavfsiz minimal CSP: script-src ataylab qo‘yilmagan (barcha tashqi manbalar
    // brauzerda tekshirilmaguncha), lekin clickjacking, base/object va formalar yopiq.
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: XAVFSIZLIK_SARLAVHALARI }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
