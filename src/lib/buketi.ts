import { existsSync } from "fs";
import path from "path";
import type { KategorijaSlug } from "./site";

export type Buket = {
  id: string;
  slug: string;
  naziv: string;
  opis: string;
  sastav: string[];
  kategorija: KategorijaSlug;
  cenaOd: number | null; // null = "cena na upit"
  istaknut: boolean;
  slikaUrl: string | null; // popunjava se SAM iz public/buketi/ (vidi nadjiSliku)
};

// Seed bez `slikaUrl` — putanja slike se ne upisuje ručno, nego se izvodi iz
// slug-a (nadjiSliku). Tako dodavanje fotografije ne dira ovaj niz.
type SeedBuket = Omit<Buket, "slikaUrl">;

/**
 * Privremeni podaci dok se ne poveže Supabase.
 * Sve funkcije ispod su async namerno — kada baza dođe, menja se samo telo
 * funkcije, a stranice koje ih pozivaju ostaju netaknute.
 */
const seed: SeedBuket[] = [
  {
    id: "1",
    slug: "sebojeva-tisina",
    naziv: "Šebojeva tišina",
    opis:
      "Buket po kome cvećara nosi ime. Šeboj u tonovima sleza, sa evkaliptusom " +
      "i belim frezijama. Miris ostaje u sobi danima.",
    sastav: ["Šeboj", "Frezija", "Evkaliptus", "Gipsofila"],
    kategorija: "sezonsko",
    cenaOd: 3500,
    istaknut: true,
  },
  {
    id: "2",
    slug: "kraljevacko-jutro",
    naziv: "Kraljevačko jutro",
    opis:
      "Vedar rođendanski buket: ranunkulusi i tulipani u toplim tonovima, " +
      "vezani platnenom trakom.",
    sastav: ["Ranunkulus", "Tulipan", "Ruskus"],
    kategorija: "rodjendan",
    cenaOd: 2800,
    istaknut: true,
  },
  {
    id: "3",
    slug: "beli-zavet",
    naziv: "Beli zavet",
    opis:
      "Svadbeni buket od belih ruža i lizijantusa, sa diskretnim zelenilom. " +
      "Radi se po meri mlade, uz probu pre venčanja.",
    sastav: ["Bela ruža", "Lizijantus", "Evkaliptus", "Čipkasti cvet"],
    kategorija: "vencanje",
    cenaOd: null,
    istaknut: true,
  },
  {
    id: "4",
    slug: "tiho-saucesce",
    naziv: "Tiho saučešće",
    opis:
      "Uzdržan aranžman u belom i zelenom, za trenutke kada reči nisu dovoljne.",
    sastav: ["Bela hrizantema", "Ljiljan", "Ruskus"],
    kategorija: "sahrana",
    cenaOd: 4000,
    istaknut: false,
  },
  {
    id: "5",
    slug: "prva-godisnjica",
    naziv: "Prva godišnjica",
    opis: "Crvene ruže bez klišea: zbijene, tamne, u mat papiru boje pepela.",
    sastav: ["Crvena ruža", "Evkaliptus"],
    kategorija: "ljubav",
    cenaOd: 3200,
    // Istaknut da „Buketi ovog meseca" ima pun donji red (1 veliki + 3).
    istaknut: true,
  },
  {
    id: "6",
    slug: "zelena-soba",
    naziv: "Zelena soba",
    opis: "Monstera u keramičkoj saksiji, poklon koji traje duže od buketa.",
    sastav: ["Monstera", "Keramička saksija"],
    kategorija: "sobne-biljke",
    cenaOd: 2200,
    istaknut: false,
  },
];

// Formati koje tražimo, redom. Vlasnica najčešće šalje .jpg sa telefona; .webp
// je tu ako se slika ručno optimizuje. next/image svejedno u letu pravi AVIF/WebP.
const EKSTENZIJE = [".jpg", ".jpeg", ".png", ".webp"];

/**
 * „Drop-in" fotografija: ako u `public/buketi/` postoji fajl sa imenom slug-a
 * (npr. `sebojeva-tisina.jpg`), vraća njegovu putanju — inače `null` (pa se crta
 * botanička zamena). Provera je na fajl-sistemu, na build-u (strane su statične),
 * pa je dovoljno DODATI fajl: nikakva izmena koda nije potrebna.
 */
function nadjiSliku(slug: string): string | null {
  for (const ext of EKSTENZIJE) {
    const putanja = path.join(process.cwd(), "public", "buketi", `${slug}${ext}`);
    if (existsSync(putanja)) return `/buketi/${slug}${ext}`;
  }
  return null;
}

function saSlikom(b: SeedBuket): Buket {
  return { ...b, slikaUrl: nadjiSliku(b.slug) };
}

export async function sviBuketi(): Promise<Buket[]> {
  return seed.map(saSlikom);
}

export async function istaknutiBuketi(): Promise<Buket[]> {
  return seed.filter((b) => b.istaknut).map(saSlikom);
}

export async function buketPoSlugu(slug: string): Promise<Buket | null> {
  const b = seed.find((x) => x.slug === slug);
  return b ? saSlikom(b) : null;
}
