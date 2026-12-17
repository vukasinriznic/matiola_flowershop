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
// slug-a (nadjiSliku). Fajl u public/buketi/ mora da se zove <slug>.<ext>.
type SeedBuket = Omit<Buket, "slikaUrl">;

/**
 * Buketi Cvećare Matiola — pravi buketi, nazivi/opisi napisani po fotografijama
 * (public/buketi/<slug>.jpeg). Sve ide „Cena na upit": broj cvetova i veličina
 * se biraju pozivom, pa i cena zavisi od toga (vidi napomenu na strani buketa).
 *
 * Funkcije su async namerno — kada dođe baza (Supabase), menja se samo telo
 * funkcije, a stranice ostaju netaknute.
 */
const seed: SeedBuket[] = [
  {
    id: "1",
    slug: "roze-raskos",
    naziv: "Roze raskoš",
    opis:
      "Raskošan naramak roze ruža sa orijentalnim ljiljanom, evkaliptusom i " +
      "gipsofilom. Veliki gest za veliku ljubav.",
    sastav: ["Roze ruža", "Orijentalni ljiljan", "Evkaliptus", "Gipsofila"],
    kategorija: "ljubav",
    cenaOd: null,
    istaknut: true,
  },
  {
    id: "2",
    slug: "tri-reci",
    naziv: "Tri reči",
    opis:
      "Tri crvene ruže kažu ono najvažnije. Uz gipsofilu, evkaliptus i ton " +
      "crvenog lagurusa, u bordo papiru — klasika koja se ne zaboravlja.",
    sastav: ["Crvena ruža", "Gipsofila", "Evkaliptus", "Lagurus"],
    kategorija: "ljubav",
    istaknut: true,
    cenaOd: null,
  },
  {
    id: "3",
    slug: "pet-sunaca",
    naziv: "Pet sunaca",
    opis:
      "Pet suncokreta koji unesu leto u sobu. Vedar buket uz gipsofilu i " +
      "zelenilo — teško je ne nasmejati se kad ga ugledaš.",
    sastav: ["Suncokret", "Gipsofila", "Ruskus"],
    kategorija: "rodjendan",
    istaknut: true,
    cenaOd: null,
  },
  {
    id: "4",
    slug: "suncane-gerbere",
    naziv: "Sunčane gerbere",
    opis:
      "Žute gerbere pune energije, uz beli ljiljan, lizijantus i solidago. " +
      "Vedar a elegantan — za rođendane koji se pamte.",
    sastav: ["Gerbera", "Beli ljiljan", "Lizijantus", "Solidago"],
    kategorija: "rodjendan",
    istaknut: true,
    cenaOd: null,
  },
  {
    id: "5",
    slug: "prvi-pogled",
    naziv: "Prvi pogled",
    opis:
      "Crvene i bele ruže zajedno — strast i nežnost u istom buketu. Sa belom " +
      "veronikom i gipsofilom, za početak nečeg lepog.",
    sastav: ["Crvena ruža", "Bela ruža", "Veronika", "Gipsofila"],
    kategorija: "rodjendan",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "6",
    slug: "rumeni-ljiljan",
    naziv: "Rumeni ljiljan",
    opis:
      "Roze orijentalni ljiljani raskošnog mirisa, uz beli lizijantus i " +
      "solidago. Nežan a upečatljiv, u srebrnom omotu.",
    sastav: ["Orijentalni ljiljan", "Lizijantus", "Solidago", "Gipsofila"],
    kategorija: "ljubav",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "7",
    slug: "kala-i-ruza",
    naziv: "Kala i ruža",
    opis:
      "Bele kale i crvena ruža u bordo-crnom papiru — elegancija i strast u " +
      "jednom. Uz belu alstromeriju i gipsofilu.",
    sastav: ["Kala", "Crvena ruža", "Alstromerija", "Gipsofila"],
    kategorija: "ljubav",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "8",
    slug: "rumena-prica",
    naziv: "Rumena priča",
    opis:
      "Lizijantus u roze, belim i krem tonovima, sa crvenom ružom u srcu " +
      "buketa. Bogata, romantična priča u roze papiru s biserima.",
    sastav: ["Lizijantus", "Crvena ruža", "Gipsofila"],
    kategorija: "ljubav",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "9",
    slug: "roze-san",
    naziv: "Roze san",
    opis:
      "Roze lizijantus i beli ljiljan u nežnom roze-zlatnom papiru. Mekan, " +
      "romantičan buket za poseban dan.",
    sastav: ["Lizijantus", "Beli ljiljan", "Gipsofila"],
    kategorija: "rodjendan",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "10",
    slug: "svecano-vece",
    naziv: "Svečano veče",
    opis:
      "Visok, svečan buket: bele gladiole, orijentalni ljiljani i pink ruže " +
      "uz alstromeriju. Za proslave koje traže nešto posebno.",
    sastav: ["Gladiola", "Orijentalni ljiljan", "Ruža", "Alstromerija", "Gipsofila"],
    kategorija: "rodjendan",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "11",
    slug: "bela-kala",
    naziv: "Bela kala",
    opis:
      "Tri bele kale čistih linija, uz solidago i gipsofilu. Minimalan i " +
      "elegantan — kao stvoren za venčanja i svečane trenutke.",
    sastav: ["Kala", "Solidago", "Gipsofila"],
    kategorija: "vencanje",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "12",
    slug: "bela-tisina",
    naziv: "Bela tišina",
    opis:
      "Uzdržan buket u belom: ljiljani i lizijantus sa gipsofilom i zelenilom. " +
      "Za trenutke kada reči nisu dovoljne.",
    sastav: ["Beli ljiljan", "Lizijantus", "Gipsofila", "Evkaliptus"],
    kategorija: "sahrana",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "13",
    slug: "prolecni-pozdrav",
    naziv: "Prolećni pozdrav",
    opis:
      "Žuti tulipani koji najavljuju proleće. Jednostavan, sunčan buket uz " +
      "gipsofilu — pozdrav koji greje.",
    sastav: ["Žuti tulipan", "Gipsofila", "Ruskus"],
    kategorija: "sezonsko",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "14",
    slug: "breskvino-jutro",
    naziv: "Breskvino jutro",
    opis:
      "Hrizanteme boje breskve uz belu-zelenu alstromeriju, u mekom breskva " +
      "papiru. Topao, nežan buket za svaki dan.",
    sastav: ["Hrizantema", "Alstromerija", "Ruskus"],
    kategorija: "sezonsko",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "15",
    slug: "lila-oblak",
    naziv: "Lila oblak",
    opis:
      "Buket raskošnog lila lizijantusa, karanfilastih latica. Otmen i " +
      "neobičan, za one koji vole suptilnu boju.",
    sastav: ["Lizijantus", "Zelenilo"],
    kategorija: "sezonsko",
    cenaOd: null,
    istaknut: false,
  },
  {
    id: "16",
    slug: "zelena-soba",
    naziv: "Zelena soba",
    opis: "Monstera u keramičkoj saksiji, poklon koji traje duže od buketa.",
    sastav: ["Monstera", "Keramička saksija"],
    kategorija: "sobne-biljke",
    cenaOd: null,
    istaknut: false,
  },
];

// Formati koje tražimo, redom. Vlasnica najčešće šalje .jpg/.jpeg sa telefona;
// next/image svejedno u letu pravi AVIF/WebP.
const EKSTENZIJE = [".jpg", ".jpeg", ".png", ".webp"];

/**
 * „Drop-in" fotografija: ako u `public/buketi/` postoji fajl sa imenom slug-a
 * (npr. `roze-raskos.jpeg`), vraća njegovu putanju — inače `null` (pa se crta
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
