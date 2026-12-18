import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Otkrij } from "@/components/Otkrij";
import { BuketKartica } from "@/components/BuketKartica";
import { BuketIzdvojen } from "@/components/BuketIzdvojen";
import { CtaSekcija } from "@/components/CtaSekcija";
import { KategorijaPlocica } from "@/components/KategorijaPlocica";
import { LokalniBiznisSema } from "@/components/LokalniBiznisSema";
import { istaknutiBuketi } from "@/lib/buketi";
import { kategorije } from "@/lib/site";

export default async function Pocetna() {
  const istaknuti = await istaknutiBuketi();
  const [prviIstaknut, ...ostaliIstaknuti] = istaknuti;

  return (
    <main className="flex-1">
      <Hero />

      {/* Istaknuti buketi — meki rozi showcase (bg-sekcija): toplija podloga uz
          CTA ton, bele kartice sa slikom i kratkim opisom „dižu se" sa nje, a
          fotke buketa i dalje nose boju. Bez gornje linije (border-b) — hero se
          gradijentom stapa u ovu roze, pa prelaz treba da ostane mek. */}
      <section className="border-b border-granica bg-sekcija">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Otkrij fokus>
            <div className="mb-10 flex items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="nadnaslov">Izdvojeno</p>
                <h2 className="font-naslov text-4xl text-ink">
                  Buketi ovog meseca
                </h2>
              </div>
              <Link
                href="/buketi"
                className="hidden shrink-0 text-sm text-akcent transition-colors duration-200 hover:text-akcent-tamni sm:block"
              >
                Svi buketi →
              </Link>
            </div>
          </Otkrij>

          {prviIstaknut && (
            <Otkrij>
              <BuketIzdvojen buket={prviIstaknut} />
            </Otkrij>
          )}

          {ostaliIstaknuti.length > 0 && (
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ostaliIstaknuti.map((b, i) => (
                <Otkrij key={b.id} kasnjenje={i * 90}>
                  <BuketKartica buket={b} showcase />
                </Otkrij>
              ))}
            </div>
          )}

          <Link
            href="/buketi"
            className="mt-10 block text-sm text-akcent transition-colors duration-200 hover:text-akcent-tamni sm:hidden"
          >
            Svi buketi →
          </Link>
        </div>
      </section>

      {/* Kategorije */}
      <section className="border-y border-granica bg-sekcija">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Otkrij fokus>
            <div className="mb-10 space-y-2">
              <p className="nadnaslov">Za svaku priliku</p>
              <h2 className="font-naslov text-4xl text-ink">Izaberite priliku</h2>
            </div>
          </Otkrij>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {kategorije.map((k, i) => (
              <Otkrij key={k.slug} kasnjenje={(i % 3) * 80}>
                <KategorijaPlocica
                  slug={k.slug}
                  naziv={k.naziv}
                  indeks={i}
                  slika={k.slika}
                  fokus={k.fokus}
                />
              </Otkrij>
            ))}
          </div>
        </div>
      </section>

      {/* Poziv na akciju — deljena komponenta (ista i na /o-nama). */}
      <CtaSekcija slikaPozadina="/kategorije/ljubav_i_godisnjica.jpg" />

      {/* Florist structured data — najvažniji on-site signal za „cvećara
          Kraljevo". Ista komponenta je i na kontaktu (isti @id, jedan entitet). */}
      <LokalniBiznisSema />
    </main>
  );
}
