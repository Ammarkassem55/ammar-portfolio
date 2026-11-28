import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://ammar-portfolio-omega-liart.vercel.app/sitemap.xml",
  };
}
