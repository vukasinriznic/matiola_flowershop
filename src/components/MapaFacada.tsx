"use client";

import { useState, type CSSProperties } from "react";

/**
 * Facade nad Google Maps embed-om — „klik za prikaz mape".
 *
 * ZAŠTO: Google `output=embed` iframe povuče ~1MB+ tuđeg JavaScripta i desetine
 * zahteva čim se montira. Na desktopu je mapa u prvom ekranu, pa `loading="lazy"`
 * ne pomaže (odmah je u vidnom polju) i uspori učitavanje kontakt strane.
 *
 * Rešenje: prvo se prikaže lagana pločica (nula mrežnih zahteva — pin + adresa
 * nacrtani CSS-om), a pravi iframe se montira TEK na prvi klik. Do tada strana
 * ne dodiruje Google.
 *
 * Hover/fokus samo zagreje konekciju (`preconnect`), da mapa posle klika stigne
 * brže. `preconnect` je jeftin i bez efekta ako korisnik ne klikne.
 */
export function MapaFacada({
  embedUrl,
  naslov,
  adresa,
}: {
  embedUrl: string;
  naslov: string;
  /** Ispisuje se na pločici pre učitavanja (npr. „Žička 92, Kraljevo"). */
  adresa: string;
}) {
  const [ucitano, setUcitano] = useState(false);
  const [zagrejano, setZagrejano] = useState(false);

  // Prvi hover/fokus otvara TCP+TLS ka Google-u unapred; klik posle stiže na
  // toplu konekciju. Radi se jednom.
  const zagrej = () => setZagrejano(true);

  if (ucitano) {
    return (
      <iframe
        src={embedUrl}
        title={`Mapa: ${naslov}, ${adresa}`}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setUcitano(true)}
      onPointerEnter={zagrej}
      onFocus={zagrej}
      aria-label={`Prikaži mapu: ${naslov}, ${adresa}`}
      className="group absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-4 bg-sekcija text-center transition-colors duration-200 hover:bg-sekcija/70"
      style={
        {
          // Meki „mapa" ton: dijagonalne linije kao nagoveštaj ulica, jedva
          // vidljive, bez ijedne slike.
          backgroundImage:
            "repeating-linear-gradient(45deg, rgb(0 0 0 / 0.02) 0 1px, transparent 1px 22px), repeating-linear-gradient(-45deg, rgb(0 0 0 / 0.02) 0 1px, transparent 1px 22px)",
        } as CSSProperties
      }
    >
      {zagrejano && (
        <>
          <link rel="preconnect" href="https://www.google.com" />
          <link rel="preconnect" href="https://maps.googleapis.com" />
          <link rel="preconnect" href="https://maps.gstatic.com" />
        </>
      )}

      {/* Pin */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-9 w-9 text-akcent drop-shadow-sm"
        fill="currentColor"
      >
        <path d="M12 2c-3.87 0-7 3.13-7 7 0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
      </svg>

      <div className="space-y-1 px-6">
        <p className="font-medium text-ink">{naslov}</p>
        <p className="text-sm text-tiho-tekst">{adresa}</p>
      </div>

      <span className="mt-1 inline-flex items-center gap-1.5 rounded-nezno border border-granica bg-card px-4 py-2 text-sm text-akcent transition-colors duration-200 group-hover:text-akcent-tamni">
        Prikaži mapu
      </span>
    </button>
  );
}
