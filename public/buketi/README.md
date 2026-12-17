# Fotografije buketa

Slike se ovde učitavaju **drop-in**: ubaci fajl sa tačnim imenom i slika se
sama pojavi na sajtu — nikakva izmena koda nije potrebna. Ako fajla nema, crta
se botanička zamena (gradijent), pa nedostatak slike ne kvari stranu.

## Ime fajla = `slug` buketa

Fajl mora da se zove tačno kao `slug` buketa iz `src/lib/buketi.ts`, plus
ekstenzija. Traže se ovim redom: `.jpg` → `.jpeg` → `.png` → `.webp`.

| Buket | Kategorija | Ime fajla |
|---|---|---|
| Roze raskoš | Ljubav | `roze-raskos.jpeg` |
| Tri reči | Ljubav | `tri-reci.jpeg` |
| Pet sunaca | Rođendan | `pet-sunaca.jpeg` |
| Sunčane gerbere | Rođendan | `suncane-gerbere.jpeg` |
| Prvi pogled | Rođendan | `prvi-pogled.jpeg` |
| Rumeni ljiljan | Ljubav | `rumeni-ljiljan.jpeg` |
| Kala i ruža | Ljubav | `kala-i-ruza.jpeg` |
| Rumena priča | Ljubav | `rumena-prica.jpeg` |
| Roze san | Rođendan | `roze-san.jpeg` |
| Svečano veče | Rođendan | `svecano-vece.jpeg` |
| Bela kala | Venčanje | `bela-kala.jpeg` |
| Bela tišina | Saučešće | `bela-tisina.jpeg` |
| Prolećni pozdrav | Sezonsko | `prolecni-pozdrav.jpeg` |
| Breskvino jutro | Sezonsko | `breskvino-jutro.jpeg` |
| Lila oblak | Sezonsko | `lila-oblak.jpeg` |
| Zelena soba | Sobne biljke | `zelena-soba.jpg` *(još bez fotke)* |

Kad se doda nov buket u `buketi.ts`, njegova slika ide kao `<novi-slug>.jpeg`.

## Format slike

- **Uspravno (portret), idealno odnos 4:5** — tako se prikazuje na strani buketa
  (`aspect-[4/5]`). Kvadrat ili druga uspravna slika takođe radi, samo se seče
  po centru (`object-cover`).
- **Najmanje ~1000 px po kraćoj strani** (oštro na retina ekranima).
- `.jpg` je sasvim dovoljno — `next/image` u letu pravi AVIF/WebP i skalira po
  potrebi, pa ručna optimizacija ništa ne dobija.
- **Samo prave fotografije Matiolinih buketa** — ne stock, ne tuđe slike
  (tuđa slika bi predstavljala tuđi proizvod kao naš).

## Posle dodavanja

Slike se čitaju na build-u (strane su statične), pa da bi se pojavile na
produkciji treba **novi build/deploy**. Na dev serveru se vide po restartu.
