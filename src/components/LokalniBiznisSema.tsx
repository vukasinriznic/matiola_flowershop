import { site } from "@/lib/site";

/**
 * Srpski nazivi dana → schema.org `DayOfWeek`.
 *
 * Obavezno: schema.org priznaje isključivo engleske vrednosti. Sa „Ponedeljak"
 * blok radnog vremena je sintaksno ispravan JSON, ali ga Google odbacuje kao
 * nepoznat dan — dakle tiho ne radi ništa. Otkriveno proverom izlaza, ne bi se
 * videlo na stranici.
 */
const DAN_U_SEMI: Record<(typeof site.radnoVreme)[number]["dan"], string> = {
  Ponedeljak: "Monday",
  Utorak: "Tuesday",
  Sreda: "Wednesday",
  Četvrtak: "Thursday",
  Petak: "Friday",
  Subota: "Saturday",
  Nedelja: "Sunday",
};

/**
 * LocalBusiness (Florist) structured data — najvažniji on-site signal za
 * lokalnu pretragu („cvećara Kraljevo"). Govori Google-u ŠTA je ovo (cvećara),
 * GDE je (adresa + koordinate), KAD radi i KAKO da se stigne.
 *
 * Stoji i na početnoj i na kontaktu (obe su verovatne ulazne strane), pa je
 * izdvojen u JEDNU komponentu — ranije je živeo samo na kontaktu, a dve kopije
 * bi se vremenom razišle. `@id` je stabilan (isti entitet na obe strane), pa ih
 * Google spaja u jedan, a ne broji kao dve različite radnje.
 *
 * Server komponenta (bez „use client") — JSON se ispisuje na serveru, pa ga
 * pauci vide odmah u HTML-u, bez čekanja na JS.
 */
export function LokalniBiznisSema() {
  const { ulica, grad, postanski } = site.adresa;
  const punaAdresa = `${ulica}, ${postanski} ${grad}`;
  // Isti „search" link kao dugme na kontaktu — vodi na Google listing radnje.
  const mapaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${site.naziv}, ${punaAdresa}`,
  )}`;

  const sema = {
    "@context": "https://schema.org",
    "@type": "Florist",
    "@id": `${site.url}/#biznis`,
    name: site.naziv,
    description: site.opis,
    url: site.url,
    telephone: site.telefon,
    image: `${site.url}/hero_open.jpg`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: ulica,
      addressLocality: grad,
      postalCode: postanski,
      addressCountry: "RS",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.koordinate.lat,
      longitude: site.koordinate.lng,
    },
    hasMap: mapaUrl,
    areaServed: { "@type": "City", name: grad },
    openingHoursSpecification: site.radnoVreme.map((d) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAN_U_SEMI[d.dan],
      opens: d.od,
      closes: d.do,
    })),
    sameAs: [site.instagram],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(sema) }}
    />
  );
}
