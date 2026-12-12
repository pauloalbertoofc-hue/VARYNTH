import type { MetadataRoute } from "next";
import { VARYNTH_PUBLIC_ORIGIN } from "@/lib/config/platform";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/download", "/cronograma-de-estudos"].map(path => ({
    url: VARYNTH_PUBLIC_ORIGIN + path,
  }));
}
