import Image from "next/image";
import type { ReactNode } from "react";
import { Otkrij } from "@/components/Otkrij";
import { PozivDugme } from "@/components/PozivDugme";
import { RadnoStanje } from "@/components/RadnoStanje";
import { site } from "@/lib/site";

/**
 * Poziv na akciju — DELJENA sekcija (početna + /o-nama), da ostanu identične
 * (ranije su bile dve kopije koje su se razilazile). Dublja roze podloga
 * (sekcija-jaka) sa fokus-gradijentom i papirnatim zrnom, veliki serif, i dve
 * botaničke grančice (šeboj) koje flankiraju tekst.
 *
 * `mix-blend-multiply` na grančicama: beli oreol iz PNG-a se stopi sa podlogom
 * i nestane. Na beloj varijanti je idealno — množenje sa belim ne menja boje
 * cveta; na roze podlozi malčice potamni cvetove (prihvatljivo).
 *
 * `belo`: bela podloga (za /o-nama, po dogovoru). `podnozje`: opcioni sadržaj
 * ispod dugmeta (npr. link ka ponudi buketa na /o-nama).
 */
export function CtaSekcija({
  belo = false,
  podnozje,
  slikaPozadina,
}: {
  belo?: boolean;
  podnozje?: ReactNode;
  /** Opcionalna foto-pozadina (npr. kategorijska slika). Preko nje ide roze veo
   *  da tekst ostane čitljiv; kad je zadata, grančice se ne prikazuju (da ne
   *  bude prebogato). */
  slikaPozadina?: string;
}) {
  return (
    <section
      className={`cta-materijal${
        belo ? " cta-materijal--belo" : ""
      } relative overflow-hidden`}
    >
      {slikaPozadina && (
        <>
          <Image
            src={slikaPozadina}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="pointer-events-none absolute inset-0 select-none object-cover"
          />
          {/* Roze veo preko slike — jači u sredini (gde je tekst) da ostane
              čitljiv, slabiji na vrhu i dnu da se slika jasnije vidi. Smanjen
              (manje „belo"): slika sada probija više, a tekstualna zona ostaje
              dovoljno prekrivena za kontrast. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(244,214,221,0.38)_0%,rgba(244,214,221,0.8)_30%,rgba(244,214,221,0.8)_72%,rgba(244,214,221,0.44)_100%)]"
          />
        </>
      )}

      <div
        aria-hidden="true"
        className="cta-zrno pointer-events-none absolute inset-0"
      />

      {/* Dekorativne grančice šeboja (providni PNG-ovi). Izlaze van ivica —
          sekcija je overflow-hidden pa se čisto seku. Čist ukras: aria-hidden
          + pointer-events-none, iza teksta. Od lg naviše (na manjem su pretesne).
          Ne prikazuju se kad postoji foto-pozadina (slika je tad ukras). */}
      {!slikaPozadina && (
        <>
          <Image
            src="/CTA_left.png"
            alt=""
            aria-hidden="true"
            width={1024}
            height={1536}
            sizes="(min-width: 1280px) 24rem, (min-width: 1024px) 20rem, 0px"
            className="pointer-events-none absolute bottom-0 left-0 hidden h-auto -translate-x-4 select-none mix-blend-multiply lg:block lg:w-80 xl:w-96"
          />
          <Image
            src="/CTA_right.png"
            alt=""
            aria-hidden="true"
            width={1024}
            height={1536}
            sizes="(min-width: 1280px) 24rem, (min-width: 1024px) 20rem, 0px"
            className="pointer-events-none absolute bottom-0 right-0 hidden h-auto translate-x-4 select-none mix-blend-multiply lg:block lg:w-80 xl:w-96"
          />
        </>
      )}

      <div className="relative mx-auto max-w-3xl px-6 py-28 text-center sm:py-32">
        <Otkrij fokus>
          {/* Diskretan detalj — nadnaslov uokviren tankim crticama. */}
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-akcent/30" aria-hidden="true" />
            <p className="nadnaslov">Po vašoj želji</p>
            <span className="h-px w-8 bg-akcent/30" aria-hidden="true" />
          </div>
          <h2 className="mx-auto mt-5 max-w-xl font-naslov text-[2.5rem] leading-[1.2] text-ink sm:text-6xl">
            Napravimo vaš buket?
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-tiho-tekst">
            Recite nam povod i koga darujete. Cveće, boje i veličinu biramo
            zajedno, telefonom ili u radnji.
          </p>
          <PozivDugme className="dugme-tecno mt-10 inline-block px-9 py-4.5 text-base font-medium">
            <span className="dt-oznaka">Pozovi {site.telefonPrikaz}</span>
          </PozivDugme>
          <div className="mt-6 flex justify-center">
            <RadnoStanje />
          </div>
          {podnozje}
        </Otkrij>
      </div>
    </section>
  );
}
