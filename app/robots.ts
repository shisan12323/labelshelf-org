import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/library", "/auth"],
      },
    ],
    sitemap: "https://labelshelf.org/sitemap.xml",
    host: "https://labelshelf.org",
  };
}
