import { img } from "./images";
import type { Localized } from "@/lib/i18n-utils";

export type Experience = {
  slug: "food-wine" | "spa" | "escape";
  number: string;
  title: Localized;
  short: Localized;
  intro: Localized;
  image: string;
  gallery: string[];
  includes: Localized<string[]>;
  packages: { name: Localized; price: number; text: Localized }[];
};

export const experiences: Experience[] = [
  {
    slug: "food-wine",
    number: "01",
    title: { hr: "Hrana i vino", en: "Food & Wine" },
    short: {
      hr: "Kušajte Jadran od istarskih tartufa do pelješkog plavca. Kuhinja je sezonska, a namirnice dolaze od ljudi koje znamo po imenu.",
      en: "Taste the Adriatic, from Istrian truffles to Pelješac Plavac. The cooking follows the seasons, with produce from people we know by name.",
    },
    intro: {
      hr: "Kuhamo od onoga što donese dan: ribari iz Rovinja, sirari iz Like, maslinari s Hvara. Svaki hotel ima svoj restoran i svoj vinski podrum, a jednom tjedno organiziramo večeru kod vinara.",
      en: "We cook with whatever the day brings: fishermen in Rovinj, cheesemakers in Lika, olive growers on Hvar. Every hotel has its own restaurant and cellar, and once a week we host dinner at a winemaker's estate.",
    },
    image: img.sharingPlates,
    gallery: [img.fineDining, img.wineTasting, img.breakfast, img.salad],
    includes: {
      hr: ["Degustacija u podrumu uz sommeliera", "Lov na tartufe u Motovunskoj šumi", "Tečaj pripreme peke", "Večera kod vinara na Pelješcu"],
      en: ["Cellar tasting with our sommelier", "Truffle hunt in the Motovun forest", "Peka cooking class", "Dinner at a Pelješac winery"],
    },
    packages: [
      { name: { hr: "Degustacija", en: "Tasting" }, price: 65, text: { hr: "Šest vina i mali zalogaji, 90 minuta.", en: "Six wines and small bites, 90 minutes." } },
      { name: { hr: "Tartufi i malvazija", en: "Truffles & Malvazija" }, price: 145, text: { hr: "Poludnevni lov na tartufe i ručak u konobi.", en: "Half-day truffle hunt and lunch at a konoba." } },
      { name: { hr: "Večer kod vinara", en: "Winemaker's Evening" }, price: 190, text: { hr: "Prijevoz, obilazak podruma i večera od pet sljedova.", en: "Transfer, cellar tour and five-course dinner." } },
    ],
  },
  {
    slug: "spa",
    number: "02",
    title: { hr: "AV Spa", en: "AV Spa" },
    short: {
      hr: "Rituali s lavandom, smiljem i morskom soli. Polako, u tišini, s pogledom na more ili na šumu.",
      en: "Rituals with lavender, immortelle and sea salt. Slow and quiet, with a view of the sea or the forest.",
    },
    intro: {
      hr: "Naši spa centri rade s biljem koje raste oko hotela. Terapeuti su školovani u Opatiji, najstarijem lječilištu na Jadranu, a tretmani počinju šalicom čaja i završavaju odmorom na terasi.",
      en: "Our spas work with the plants that grow around each hotel. The therapists trained in Opatija, the oldest health resort on the Adriatic, and every treatment begins with tea and ends with rest on the terrace.",
    },
    image: img.massage,
    gallery: [img.facial, img.spaTowels, img.facialMask, img.spaOil],
    includes: {
      hr: ["Masaža s uljem lavande", "Piling morskom soli iz Nina", "Finska sauna i parna kupelj", "Joga uz izlazak sunca"],
      en: ["Lavender oil massage", "Nin sea-salt scrub", "Finnish sauna and steam room", "Sunrise yoga"],
    },
    packages: [
      { name: { hr: "Jadranski ritual", en: "Adriatic Ritual" }, price: 95, text: { hr: "Piling i masaža cijelog tijela, 75 minuta.", en: "Scrub and full-body massage, 75 minutes." } },
      { name: { hr: "Smilje za lice", en: "Immortelle Facial" }, price: 85, text: { hr: "Tretman lica sa smiljem, 60 minuta.", en: "Immortelle facial, 60 minutes." } },
      { name: { hr: "Spa dan", en: "Spa Day" }, price: 210, text: { hr: "Tri tretmana, ručak i cjelodnevni pristup spa centru.", en: "Three treatments, lunch and all-day spa access." } },
    ],
  },
  {
    slug: "escape",
    number: "03",
    title: { hr: "Mjesto za bijeg", en: "Escape Spot" },
    short: {
      hr: "Brodom do skrivenih uvala, pješice kroz Velebit, biciklom po istarskim stazama. Bez gužve i bez žurbe.",
      en: "By boat to hidden coves, on foot across Velebit, by bike along Istrian trails. No crowds, no rush.",
    },
    intro: {
      hr: "Najbolji dio Hrvatske često je onaj do kojeg se teško dolazi. Naši domaćini znaju uvale bez imena na karti, staze kojima ne idu autobusi i konobe koje rade samo kad je vlasnik doma.",
      en: "The best of Croatia is often the hardest to reach. Our hosts know coves with no name on the map, trails the tour buses never take, and konobas that open only when the owner is home.",
    },
    image: img.mountainBed,
    gallery: [img.beachSunrise, img.traveller, img.lake, img.infinityDeck],
    includes: {
      hr: ["Privatni brod do Paklenih otoka", "Planinarenje Velebitom s vodičem", "Biciklom po Parenzani", "Kajak oko Lokruma u zoru"],
      en: ["Private boat to the Pakleni islands", "Guided Velebit hike", "Cycling the Parenzana trail", "Dawn kayak around Lokrum"],
    },
    packages: [
      { name: { hr: "Pola dana na moru", en: "Half Day at Sea" }, price: 120, text: { hr: "Brod, skiper i piknik za dvoje.", en: "Boat, skipper and picnic for two." } },
      { name: { hr: "Velebitska staza", en: "Velebit Trail" }, price: 90, text: { hr: "Cjelodnevni izlet s vodičem i ručkom.", en: "Full-day guided hike with lunch." } },
      { name: { hr: "Tri dana bez mreže", en: "Three Days Offline" }, price: 740, text: { hr: "Dvije noći u Lodge Korani, izleti i pansion.", en: "Two nights at Lodge Korana, outings and full board." } },
    ],
  },
];

export function getExperience(slug: string) {
  return experiences.find((e) => e.slug === slug);
}
