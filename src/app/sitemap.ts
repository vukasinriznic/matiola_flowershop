import type { MetadataRoute } from "next";
import { sviBuketi } from "@/lib/buketi";
import { site } from "@/lib/site";

/**
 * sitemap.xml (Next ga generiše iz ove funkcije, dostupan na /sitemap.xml).
 *
 * Nabraja SVE strane: statične + po jednu za svaki buket. Strane buketa se
 * dobijaju iz istog izvora kao i sam sajt (`sviBuketi`) — kad se buket doda u
 * buketi.ts, sam uđe i u sitemap pri sledećem buildu, bez ručnog dopisivanja.
 *
 * `priority` je RELATIVAN (0–1): početna 1.0, ponuda 0.9, buketi 0.8, kontakt
 * 0.7, o-nama 0.6 — signal Google-u šta je najvažnije. `lastModified` je vreme
 * builda; kad dođe baza, može da se veže za stvarni datum izmene buketa.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sada = new Date();
  const buketi = await sviBuketi();

  const staticne: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: sada, changeFrequency: "monthly", priority: 1 },
    {
      url: `${site.url}/buketi`,
      lastModified: sada,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${site.url}/kontakt`,
      lastModified: sada,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${site.url}/o-nama`,
      lastModified: sada,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  const straneBuketa: MetadataRoute.Sitemap = buketi.map((b) => ({
    url: `${site.url}/buketi/${b.slug}`,
    lastModified: sada,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticne, ...straneBuketa];
}
