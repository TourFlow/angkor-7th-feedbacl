import { getDomain } from "@/lib/dev";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    host: getDomain(),
    sitemap: `${getDomain()}/sitemap.xml`,
  };
}
