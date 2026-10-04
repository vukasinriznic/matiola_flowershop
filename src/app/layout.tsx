import type { Metadata } from "next";
import { Playfair_Display, Lato, Parisienne } from "next/font/google";
import { site } from "@/lib/site";
import { GlatkiSkrol } from "@/components/GlatkiSkrol";
import { Zaglavlje } from "@/components/Zaglavlje";
import { Podnozje } from "@/components/Podnozje";
import "./globals.css";

// latin-ext je OBAVEZAN subset — bez njega se č, ć, š, ž i đ crtaju iz fallback
// fonta (istorija: Cormorant je odbačen jer su mu kvačice lebdele na 83% visine;
// merenje u DIZAJN.md).
//
// Playfair Display (naslovi): elegantan serif visokog kontrasta, „butik/venčanje"
// ton. Podržava latin-ext. Kvačice (č/ć/š/ž) mu stoje visoko, pa višered naslova
// traži veći prored — tesni su podignuti na leading-[1.2] (hero, CTA).
const playfair = Playfair_Display({
  variable: "--font-naslov-font",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Lato (telo): topao humanistički sans, latin-ext. NEMA težinu 500 (ima 400/700).
// Dugmad su zato fiksirana na 700 preko `.dt-oznaka` u globals.css (ne `font-medium`).
const lato = Lato({
  variable: "--font-telo-font",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  display: "swap",
});

// Parisienne (rukopis): elegantan skript, SAMO za akcenat u hero naslovu
// („nosi uspomenu"). Ima samo `latin` subset — zato isključivo za tekst bez
// kvačica; trenutni hero ih nema. Ako hero dobije č/ć/š/ž u skript delu, mora
// se zameniti fontom sa latin-ext podrškom.
const parisienne = Parisienne({
  variable: "--font-rukopis-font",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  // metadataBase: bez njega Next sve OG/canonical URL-ove računa od
  // `localhost` (uz upozorenje u buildu). Sa njim su relativni putevi
  // (`canonical: "/"`, OG slika) razrešeni na pravi domen.
  metadataBase: new URL(site.url),
  title: {
    default: `${site.naziv}, Kraljevo`,
    template: `%s · ${site.naziv}`,
  },
  description: site.opis,
  keywords: [
    "cvećara Kraljevo",
    "cvećara Kovači",
    "cvećara Kovači Kraljevo",
    "cveće Kraljevo",
    "buketi Kraljevo",
    "cvećara kod Žiče",
    "Matiola",
    "svadbeni buket Kraljevo",
  ],
  // Canonical za početnu. Podstranice postavljaju svoj (`alternates.canonical`)
  // u sopstvenoj metadata — inače naslede ovaj i sve bi pokazivalo na „/".
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.naziv}, Kraljevo`,
    description: site.opis,
    url: site.url,
    siteName: site.naziv,
    locale: "sr_RS",
    type: "website",
    // OG slika se dodaje sama iz app/opengraph-image.jpg (file convention);
    // Next joj upiše apsolutni URL i dimenzije, i twitter karticu.
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="sr"
      className={`${playfair.variable} ${lato.variable} ${parisienne.variable} h-full`}
    >
      {/* Zaglavlje i podnožje stoje OVDE, a ne po stranama: isti su svuda, a
          zaglavlje je `fixed` pa i ne sme da se remontira pri navigaciji —
          inače bi se load-ulaz nava vrteo iznova na svaki klik. Svaka strana
          donosi svoj `<main className="flex-1">`. */}
      <body className="min-h-full flex flex-col">
        <GlatkiSkrol>
          <Zaglavlje />
          {children}
          <Podnozje />
        </GlatkiSkrol>
      </body>
    </html>
  );
}
