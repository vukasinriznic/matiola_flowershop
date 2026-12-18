import Link from "next/link";
import { formatCena } from "@/lib/cena";
import type { Buket } from "@/lib/buketi";
import { kategorije } from "@/lib/site";
import { SlikaBuketa } from "./SlikaBuketa";

export function BuketKartica({
  buket,
  prioritet = false,
  // showcase: bela kartica sa okvirom + kratak opis — za rozi showcase na
  // početnoj (kartica se „diže" sa roze podloge). Default (lista /buketi) ostaje
  // čist: samo slika + naziv + cena, bez okvira.
  showcase = false,
}: {
  buket: Buket;
  prioritet?: boolean;
  showcase?: boolean;
}) {
  const kategorija = kategorije.find((k) => k.slug === buket.kategorija);

  return (
    <Link href={`/buketi/${buket.slug}`} className="group block h-full">
      <article
        className={
          showcase
            ? "flex h-full flex-col overflow-hidden rounded-meko border border-granica bg-card shadow-sm transition-shadow duration-300 group-hover:shadow-md"
            : "space-y-3"
        }
      >
        <div
          className={`relative aspect-[4/5] overflow-hidden bg-sekcija ${
            showcase ? "" : "rounded-nezno"
          }`}
        >
          <SlikaBuketa
            slikaUrl={buket.slikaUrl}
            naziv={buket.naziv}
            slug={buket.slug}
            prioritet={prioritet}
            klasa="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className={showcase ? "flex flex-1 flex-col gap-1.5 p-5" : "space-y-1"}>
          {kategorija && <p className="nadnaslov">{kategorija.naziv}</p>}
          <h3 className="font-naslov text-xl text-ink transition-colors duration-200 group-hover:text-akcent">
            {buket.naziv}
          </h3>
          {showcase && (
            <p className="line-clamp-2 text-sm leading-relaxed text-tiho-tekst">
              {buket.opis}
            </p>
          )}
          <p
            className={`text-sm text-tiho-tekst ${showcase ? "mt-auto pt-1" : ""}`}
          >
            {formatCena(buket.cenaOd)}
          </p>
        </div>
      </article>
    </Link>
  );
}
