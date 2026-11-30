import { img } from "./images";
import type { Localized } from "@/lib/i18n-utils";

export type Restaurant = {
  name: string;
  hotel: string;
  cuisine: Localized;
  hours: Localized;
  image: string;
  text: Localized;
};

export const restaurants: Restaurant[] = [
  {
    name: "Konoba Mulini",
    hotel: "rovinj",
    cuisine: { hr: "Istarska kuhinja", en: "Istrian kitchen" },
    hours: { hr: "Svaki dan 12–23 h", en: "Daily 12pm–11pm" },
    image: img.restaurantLight,
    text: {
      hr: "Fuži s tartufima, maneštra i riba iz rovinjske ribarnice, uz vina iz pedesetak istarskih podruma.",
      en: "Truffle fuži, maneštra and fish from the Rovinj market, with wines from some fifty Istrian cellars.",
    },
  },
  {
    name: "Bellevue 1896",
    hotel: "opatija",
    cuisine: { hr: "Kvarnerska fine dining", en: "Kvarner fine dining" },
    hours: { hr: "Uto–Ned 19–23 h", en: "Tue–Sun 7pm–11pm" },
    image: img.fineDining,
    text: {
      hr: "Kvarnerski škampi, maruni s Učke i degustacijski meni od sedam sljedova u nekadašnjoj plesnoj dvorani.",
      en: "Kvarner langoustines, Učka chestnuts and a seven-course tasting menu in the former ballroom.",
    },
  },
  {
    name: "Ognjište",
    hotel: "plitvice",
    cuisine: { hr: "Lička kuhinja s ognjišta", en: "Lika hearth cooking" },
    hours: { hr: "Svaki dan 7–22 h", en: "Daily 7am–10pm" },
    image: img.restaurantDark,
    text: {
      hr: "Janjetina ispod peke, pastrva iz Gacke i domaći kruh pečen svako jutro u krušnoj peći.",
      en: "Lamb under the peka, trout from the Gacka river and bread baked every morning in the wood oven.",
    },
  },
  {
    name: "Pakleni Beach Club",
    hotel: "hvar",
    cuisine: { hr: "Riba i roštilj uz more", en: "Seaside fish & grill" },
    hours: { hr: "Svibanj–listopad 10–22 h", en: "May–Oct 10am–10pm" },
    image: img.terraceSea,
    text: {
      hr: "Ulov dana s gradela, salate iz vrta i hladan pošip na terasi iznad mora.",
      en: "Catch of the day from the grill, salads from the garden and cold Pošip on a terrace over the sea.",
    },
  },
  {
    name: "Lokrum Terrace",
    hotel: "dubrovnik",
    cuisine: { hr: "Dalmatinska kuhinja", en: "Dalmatian cuisine" },
    hours: { hr: "Svaki dan 18–24 h", en: "Daily 6pm–midnight" },
    image: img.bar,
    text: {
      hr: "Stonske kamenice, crni rižoto i pogled na zidine dok sunce zalazi iza Lokruma.",
      en: "Ston oysters, black risotto and a view of the walls as the sun sets behind Lokrum.",
    },
  },
];

export type MenuItem = { name: Localized; note: Localized; price: number };

export const signatureMenu: { section: Localized; items: MenuItem[] }[] = [
  {
    section: { hr: "Za početak", en: "To begin" },
    items: [
      { name: { hr: "Stonske kamenice", en: "Ston oysters" }, note: { hr: "limun, maslinovo ulje", en: "lemon, olive oil" }, price: 18 },
      { name: { hr: "Istarski pršut", en: "Istrian prosciutto" }, note: { hr: "24 mjeseca, masline", en: "24 months, olives" }, price: 16 },
      { name: { hr: "Carpaccio od tune", en: "Tuna carpaccio" }, note: { hr: "kapari, komorač", en: "capers, fennel" }, price: 21 },
    ],
  },
  {
    section: { hr: "Glavna jela", en: "Mains" },
    items: [
      { name: { hr: "Fuži s bijelim tartufom", en: "Fuži with white truffle" }, note: { hr: "maslac, parmezan", en: "butter, parmesan" }, price: 38 },
      { name: { hr: "Brudet od jadranske ribe", en: "Adriatic fish brudet" }, note: { hr: "palenta", en: "polenta" }, price: 32 },
      { name: { hr: "Janjetina ispod peke", en: "Lamb under the peka" }, note: { hr: "krumpir, ružmarin", en: "potatoes, rosemary" }, price: 34 },
    ],
  },
  {
    section: { hr: "Za kraj", en: "To finish" },
    items: [
      { name: { hr: "Rožata", en: "Rožata" }, note: { hr: "dubrovačka krema od jaja", en: "Dubrovnik custard" }, price: 9 },
      { name: { hr: "Fritule", en: "Fritule" }, note: { hr: "rakija od rogača", en: "carob brandy" }, price: 8 },
    ],
  },
];

export type Hall = { name: string; hotel: string; area: number; theatre: number; banquet: number; classroom: number; daylight: boolean };

export const halls: Hall[] = [
  { name: "Dvorana Carska", hotel: "opatija", area: 320, theatre: 280, banquet: 200, classroom: 140, daylight: true },
  { name: "Zimska bašta", hotel: "opatija", area: 180, theatre: 140, banquet: 110, classroom: 80, daylight: true },
  { name: "Ploče Salon", hotel: "dubrovnik", area: 120, theatre: 90, banquet: 70, classroom: 48, daylight: true },
  { name: "Konoba Mulini", hotel: "rovinj", area: 95, theatre: 60, banquet: 56, classroom: 32, daylight: false },
  { name: "Šumska kuća", hotel: "plitvice", area: 80, theatre: 50, banquet: 40, classroom: 28, daylight: true },
];

export type Job = { title: Localized; hotel: string; type: Localized; text: Localized };

export const jobs: Job[] = [
  {
    title: { hr: "Chef de partie", en: "Chef de Partie" },
    hotel: "rovinj",
    type: { hr: "Sezonski, ožujak–studeni", en: "Seasonal, March–November" },
    text: {
      hr: "Tražimo kuhara koji voli istarske namirnice i rad s lokalnim dobavljačima. Smještaj osiguran.",
      en: "We're looking for a cook who loves Istrian produce and working with local suppliers. Accommodation provided.",
    },
  },
  {
    title: { hr: "Spa terapeut/kinja", en: "Spa Therapist" },
    hotel: "hvar",
    type: { hr: "Sezonski, travanj–listopad", en: "Seasonal, April–October" },
    text: {
      hr: "Iskustvo s masažama i tretmanima lica, poznavanje engleskog. Edukacija iz naših rituala osigurana.",
      en: "Experience with massage and facials, good English. Training in our rituals provided.",
    },
  },
  {
    title: { hr: "Voditelj/ica recepcije", en: "Front Office Manager" },
    hotel: "dubrovnik",
    type: { hr: "Stalni radni odnos", en: "Permanent" },
    text: {
      hr: "Vodite tim od šest ljudi i brinete o tome da se svaki gost osjeća kao jedini.",
      en: "Lead a team of six and make sure every guest feels like the only one.",
    },
  },
  {
    title: { hr: "Vodič/ica u prirodi", en: "Nature Guide" },
    hotel: "plitvice",
    type: { hr: "Stalni radni odnos", en: "Permanent" },
    text: {
      hr: "Poznajete Liku, Velebit i Plitvice, i volite to pokazati drugima. Licenca turističkog vodiča je prednost.",
      en: "You know Lika, Velebit and Plitvice and love showing them to others. A tour guide licence is an advantage.",
    },
  },
];
