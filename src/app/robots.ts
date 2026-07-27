import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * robots.txt (Next ga generiše iz ove funkcije, dostupan na /robots.txt).
 *
 * Ceo sajt je javan i indeksabilan — pušta sve pauke svuda i upućuje ih na
 * sitemap. Domen dolazi iz `site.url` (jedini izvor istine), pa se ne razilazi
 * sa sitemap-om i canonical-ima.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
