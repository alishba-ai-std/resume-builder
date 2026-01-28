import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/dashboard",
      crawlDelay: 1,
    },
    sitemap: "https://resumepro.com/sitemap.xml",
  };
}
