import type { Metadata } from "next";
import Link from "next/link";
import { CtaSekcija } from "@/components/CtaSekcija";
import { Otkrij } from "@/components/Otkrij";
import { TekstScrub } from "@/components/TekstScrub";
import { UvodONama } from "@/components/UvodONama";
import { site } from "@/lib/site";

/**
 * Sadržaj strane „O nama" — PRAVI tekst vlasnice (Loleta Minić), poslat
 * 02.08.2026. Skraćen i blago prilagođen za SEO (spomenut Kraljevo, uz „buket"
 * i „aranžman"), ali sve bitno je zadržano: otvaranje (januar 2025), misija,
 * način rada i odnos prema kupcima. Zamenjuje raniji privremeni (izmišljeni)
 * tekst.
 */
const oNama = {
  godinaOsnivanja: "2025",
  imeVlasnice: "Loleta Minić",
  uvod:
    "Cvećara Matiola u Kraljevu otvorila je vrata u januaru 2025, sa željom " +
    "da svaki cvet prenese emociju i ulepša nečiji poseban trenutak.",
  prica:
    "Sve je počelo iz ljubavi prema cveću i želje da nastane mesto gde je " +
    "svaki aranžman više od običnog buketa. Vodi nas ideja da cveće kaže ono " +
    "što reči ponekad ne mogu, pa svaki buket radimo sa pažnjom i " +
    "posvećenošću — prilagođen vašoj želji i prilici za koju je namenjen.",
  odnosPremaKupcima:
    "Naši kupci su nam na prvom mestu. Rado ćemo vas saslušati, pomoći pri " +
    "izboru i zajedno pronaći savršeno cveće za svaku priliku — poklon, " +
    "slavlje ili znak pažnje iz srca. Radujemo se vašoj poseti i buketu koji " +
    "ćemo stvoriti zajedno.",
} as const;

export const metadata: Metadata = {
  title: "O nama",
  description: `${site.naziv} u Kraljevu (${site.adresa.naselje}), od 2025. Ručno rađeni buketi i aranžmani, prilagođeni vašoj želji i prilici.`,
  alternates: { canonical: "/o-nama" },
};

export default function ONamaStrana() {
  return (
    <main className="flex-1">
      {/* Uvodna sekvenca — fotografija lokala fiksirana na vrhu raste skrolom
          do punog ekrana, pa se preko nje otkriva tekst (vidi UvodONama.tsx). */}
      <UvodONama uvod={oNama.uvod} />

      {/* Priča u roze sekciji — pasusi se otkrivaju karakter po karakter na
          skrol (TekstScrub), istim potpisom kao tekst u uvodnoj sekvenci;
          zato i isti serif stil, da se dve celine čitaju kao jedna priča. */}
      <section className="border-y border-granica bg-sekcija">
        <div className="mx-auto max-w-3xl space-y-10 px-6 py-24">
          <TekstScrub
            tekst={oNama.prica}
            className="font-naslov text-2xl leading-relaxed text-ink sm:text-3xl"
          />
          <TekstScrub
            tekst={oNama.odnosPremaKupcima}
            className="font-naslov text-2xl leading-relaxed text-ink sm:text-3xl"
          />
          <Otkrij>
            <p className="text-sm text-tiho-tekst">
              — {oNama.imeVlasnice}, vlasnica Cvećare Matiola · od{" "}
              {oNama.godinaOsnivanja}.
            </p>
          </Otkrij>
        </div>
      </section>

      {/* Poziv na akciju — IDENTIČNA kao na početnoj (ista roze podloga i ista
          foto-pozadina); jedina razlika je link ka ponudi buketa u podnožju. */}
      <CtaSekcija
        slikaPozadina="/kategorije/ljubav_i_godisnjica.jpg"
        podnozje={
          <p className="mt-8 text-sm">
            <Link
              href="/buketi"
              className="text-akcent transition-colors duration-200 hover:text-akcent-tamni"
            >
              Pogledajte ponudu buketa →
            </Link>
          </p>
        }
      />
    </main>
  );
}
