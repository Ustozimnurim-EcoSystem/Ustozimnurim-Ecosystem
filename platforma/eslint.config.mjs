import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // React Bits komponentlari registry'dan (shadcn CLI) o‘zgarishsiz olingan. Ularni qo‘lda qayta
  // yozsak, keyingi yangilanishda farq yo‘qoladi, shuning uchun ikki qoida faqat shu papkada o‘chirilgan.
  {
    files: ["src/components/react-bits/**"],
    rules: {
      "react-hooks/refs": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);

export default eslintConfig;
