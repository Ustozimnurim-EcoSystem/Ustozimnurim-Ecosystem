import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/kirish", "/royxatdan-otish", "/parolni-tiklash", "/panel"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
