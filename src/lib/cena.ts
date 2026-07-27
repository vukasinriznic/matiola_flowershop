/**
 * Formatiranje cene — čista funkcija, bez ikakvih server zavisnosti.
 *
 * Namerno ODVOJENA od `buketi.ts`: taj fajl čita fajl-sistem (`fs`, tražeći
 * slike buketa), pa ne sme u client bundle. Kartice buketa su klijentske
 * (renderuje ih `BuketiPregled`) i trebaju samo ovu funkciju — uvoze je odavde,
 * a `buketi.ts` ostaje čisto serverski.
 */
export function formatCena(cenaOd: number | null): string {
  if (cenaOd === null) return "Cena na upit";
  return `od ${cenaOd.toLocaleString("sr-RS")} RSD`;
}
