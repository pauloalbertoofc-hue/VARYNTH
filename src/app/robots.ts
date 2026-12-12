import type { MetadataRoute } from "next";
import { VARYNTH_PUBLIC_ORIGIN } from "@/lib/config/platform";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/$", "/download", "/cronograma-de-estudos"], disallow: ["/dashboard", "/modules/", "/projects", "/api/", "/login"] },
    sitemap: VARYNTH_PUBLIC_ORIGIN + "/sitemap.xml",
  };
}
