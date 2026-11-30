# Adria Verde: butik hoteli na Jadranu

Web stranica izmišljenog lanca butik hotela na hrvatskoj obali (Rovinj, Opatija, Plitvice, Hvar, Dubrovnik).
Početna stranica prati dizajn iz `ui.webp`. Ostale stranice koriste isti vizualni sustav s različitim rasporedima.

- **Jezici:** hrvatski (zadani, `/`) i engleski (`/en`), s lokaliziranim URL-ovima (`/o-nama` ↔ `/en/about`)
- **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, next-intl, Embla Carousel, lucide-react
- **Hosting:** Vercel, bez dodatne konfiguracije

## Pokretanje

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # produkcijski build (statički generira sve HR i EN rute)
npm run start
npm run lint
npm run typecheck
```

Potreban je Node.js 20.9 ili noviji.

## Stranice

| HR | EN | Opis |
|---|---|---|
| `/` | `/en` | Početna (replika dizajna) |
| `/hoteli`, `/hoteli/[slug]` | `/en/hotels`, `/en/hotels/[slug]` | Popis s filterom regija i kartom, detalj hotela sa sobama |
| `/o-nama` | `/en/about` | Priča, vremenska crta, brojke, vrijednosti |
| `/dozivljaji`, `/dozivljaji/[slug]` | `/en/experiences`, … | Hrana i vino, spa, mjesta za bijeg |
| `/konferencije` | `/en/conferences` | Dvorane i kapaciteti, oprema, upit za ponudu |
| `/proslave` | `/en/celebrate` | Vjenčanja, privatne proslave, rođendani (tabovi, `#weddings` …) |
| `/gastronomija` | `/en/dining` | Restorani i jelovnik |
| `/trgovina`, `/trgovina/[slug]` | `/en/shop`, … | Vina, spa proizvodi, poklon bonovi (narudžba upitom) |
| `/kontakt` | `/en/contact` | Kontakt forma, kontakti hotela, česta pitanja (`#faq`) |
| `/rezervacija` | `/en/booking` | Upit za rezervaciju u 3 koraka |
| `/galerija` | `/en/gallery` | Masonry galerija s filterom i lightboxom |
| `/magazin`, `/magazin/[slug]` | `/en/journal`, … | Članci |
| `/karijere` | `/en/careers` | Pogodnosti i otvorene pozicije |
| `/uvjeti`, `/privatnost` | `/en/terms`, `/en/privacy` | Pravni tekstovi |

## Struktura

```
src/
  app/[locale]/…        stranice (mape nose interne, engleske nazive ruta)
  app/api/inquiry/      endpoint za sve forme
  i18n/routing.ts       jezici i lokalizirani URL-ovi (pathnames)
  messages/hr.json      UI tekstovi (en.json mora imati iste ključeve)
  data/                 sadržaj: hoteli, proizvodi, doživljaji, članci, restorani, slike
  components/           layout (Header, Footer), ui (Button, Field…), sections (blokovi stranica)
  proxy.ts              next-intl routing (Next 16 "proxy", nekadašnji middleware)
```

- **Novi tekst:** dodajte ključ u `src/messages/hr.json` i `src/messages/en.json`. TypeScript provjerava ključeve.
- **Novi hotel ili proizvod:** dodajte zapis u `src/data/hotels.ts` ili `src/data/products.ts`. Stranica, sitemap i izbornik se generiraju automatski.
- **Slike:** sve su na jednom mjestu, u `src/data/images.ts` (Unsplash, servirano kroz `next/image`). Za vlastite fotografije stavite datoteke u `public/` i zamijenite URL-ove.

## Forme

Sve forme (kontakt, rezervacija, konferencije, newsletter, narudžbe) šalju JSON na `POST /api/inquiry`.
Endpoint trenutno samo validira podatke i vraća `{ ok: true }`, a e-mailovi se ne šalju.
Za stvarno slanje dodajte providera u `src/app/api/inquiry/route.ts`, npr. [Resend](https://resend.com):

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);
await resend.emails.send({ from: "web@vasadomena.hr", to: "info@vasadomena.hr", subject: `Upit: ${kind}`, text: JSON.stringify(body, null, 2) });
```

Varijablu `RESEND_API_KEY` postavite u Vercelu (Settings → Environment Variables).

## Deploy na Vercel

1. Na [vercel.com/new](https://vercel.com/new) odaberite **Import Git Repository**, pa repozitorij `luxury-portfolio`.
2. Framework se prepoznaje automatski (Next.js). Ostavite zadane postavke i kliknite **Deploy**.
3. (Opcionalno) Postavite `NEXT_PUBLIC_SITE_URL` na vlastitu domenu. Bez toga se za canonical URL-ove i sitemap koristi Vercelova produkcijska domena.

Svaki push na `main` pokreće novi deploy.

## Napomene

- Sadržaj (hoteli, kontakti, cijene) je izmišljen, a e-mail adrese koriste rezerviranu domenu `.example`.
- Fotografije: [Unsplash](https://unsplash.com/license).
