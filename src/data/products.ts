import { img } from "./images";
import type { Localized } from "@/lib/i18n-utils";

export type ProductCategory = "wine" | "spa" | "voucher";

export type Product = {
  slug: string;
  category: ProductCategory;
  name: Localized;
  origin: Localized;
  price: number;
  priceFrom?: boolean;
  image: string;
  description: Localized;
  details: Localized<string[]>;
};

export const products: Product[] = [
  {
    slug: "malvazija-mulini",
    category: "wine",
    name: { hr: "Malvazija Mulini 2023", en: "Malvazija Mulini 2023" },
    origin: { hr: "Motovun, Istra", en: "Motovun, Istria" },
    price: 28,
    image: img.wineGrapes,
    description: {
      hr: "Svježa istarska malvazija s notama bagrema, zelene jabuke i laganom slanoćom. Punimo je za Villu Mulini u maloj obiteljskoj vinariji ispod Motovuna.",
      en: "A fresh Istrian Malvazija with acacia, green apple and a light saline finish. Bottled for Villa Mulini by a small family winery below Motovun.",
    },
    details: {
      hr: ["Bijelo suho vino", "13 % alkohola", "Servirati na 10–12 °C", "0,75 l"],
      en: ["Dry white wine", "13% ABV", "Serve at 10–12 °C", "750 ml"],
    },
  },
  {
    slug: "teran-crvena-zemlja",
    category: "wine",
    name: { hr: "Teran Crvena zemlja 2021", en: "Teran Red Earth 2021" },
    origin: { hr: "Buje, Istra", en: "Buje, Istria" },
    price: 34,
    image: img.winePour,
    description: {
      hr: "Teran s crvene istarske zemlje: sočan, živahan, s okusom šumskog voća i papra. Odličan uz pršut i divljač.",
      en: "Teran from Istria's red soil: juicy and lively, with wild berries and black pepper. Excellent with prosciutto and game.",
    },
    details: {
      hr: ["Crveno suho vino", "12,8 % alkohola", "Servirati na 16 °C", "0,75 l"],
      en: ["Dry red wine", "12.8% ABV", "Serve at 16 °C", "750 ml"],
    },
  },
  {
    slug: "plavac-dingac",
    category: "wine",
    name: { hr: "Plavac mali Dingač 2020", en: "Plavac Mali Dingač 2020" },
    origin: { hr: "Pelješac, Dalmacija", en: "Pelješac, Dalmatia" },
    price: 58,
    image: img.wineToast,
    description: {
      hr: "Snažan plavac sa strmih padina Dingača, gdje loza raste između mora i kamena. Puno tijelo, suha šljiva, rogač i mediteransko bilje.",
      en: "A powerful Plavac from the steep slopes of Dingač, where vines grow between sea and stone. Full-bodied, with dried plum, carob and Mediterranean herbs.",
    },
    details: {
      hr: ["Crveno suho vino", "14,5 % alkohola", "Dekantirati 1 sat", "0,75 l"],
      en: ["Dry red wine", "14.5% ABV", "Decant for 1 hour", "750 ml"],
    },
  },
  {
    slug: "posip-korcula",
    category: "wine",
    name: { hr: "Pošip Korčula 2023", en: "Pošip Korčula 2023" },
    origin: { hr: "Čara, Korčula", en: "Čara, Korčula" },
    price: 26,
    image: img.wineVineyard,
    description: {
      hr: "Korčulanski pošip s mirisom marelice i bijelog cvijeća, zaobljen i svjež. Naš izbor uz ribu s gradela.",
      en: "Korčula Pošip with apricot and white blossom, rounded and fresh. Our pick for grilled fish.",
    },
    details: {
      hr: ["Bijelo suho vino", "13,5 % alkohola", "Servirati na 10 °C", "0,75 l"],
      en: ["Dry white wine", "13.5% ABV", "Serve at 10 °C", "750 ml"],
    },
  },
  {
    slug: "ulje-lavande",
    category: "spa",
    name: { hr: "Ulje lavande s Hvara", en: "Hvar Lavender Oil" },
    origin: { hr: "Velo Grablje, Hvar", en: "Velo Grablje, Hvar" },
    price: 24,
    image: img.spaOil,
    description: {
      hr: "Eterično ulje lavande destilirano na starim hvarskim kotlovima. Isto ulje koristimo u spa ritualima u Palmižana Retreatu.",
      en: "Lavender essential oil distilled in old Hvar copper stills. The same oil we use in the spa rituals at Palmižana Retreat.",
    },
    details: {
      hr: ["100 % prirodno", "30 ml", "Za masažu i kupke"],
      en: ["100% natural", "30 ml", "For massage and baths"],
    },
  },
  {
    slug: "sapuni-maslina",
    category: "spa",
    name: { hr: "Sapuni od maslinova ulja (set)", en: "Olive Oil Soap Set" },
    origin: { hr: "Istra", en: "Istria" },
    price: 18,
    image: img.soaps,
    description: {
      hr: "Tri ručno rađena sapuna od istarskog maslinova ulja: lavanda, ružmarin i smilje. Hladni postupak, bez palminog ulja.",
      en: "Three handmade soaps from Istrian olive oil: lavender, rosemary and immortelle. Cold-processed, palm-oil free.",
    },
    details: {
      hr: ["3 × 100 g", "Hladni postupak", "Biorazgradivo pakiranje"],
      en: ["3 × 100 g", "Cold-processed", "Compostable packaging"],
    },
  },
  {
    slug: "krema-smilje",
    category: "spa",
    name: { hr: "Krema za lice sa smiljem", en: "Immortelle Face Cream" },
    origin: { hr: "Dalmacija", en: "Dalmatia" },
    price: 39,
    image: img.cream,
    description: {
      hr: "Bogata krema s hidrolatom i uljem dalmatinskog smilja. Smiruje kožu nakon sunca i mora.",
      en: "A rich cream with hydrosol and oil of Dalmatian immortelle. Calms the skin after sun and sea.",
    },
    details: {
      hr: ["50 ml", "Za sve tipove kože", "Bez parabena"],
      en: ["50 ml", "For all skin types", "Paraben free"],
    },
  },
  {
    slug: "maska-alge",
    category: "spa",
    name: { hr: "Maska za kosu s algama", en: "Sea Algae Hair Mask" },
    origin: { hr: "Kvarner", en: "Kvarner" },
    price: 32,
    image: img.hairMask,
    description: {
      hr: "Hranjiva maska s jadranskim algama i uljem badema, za kosu umornu od soli i sunca.",
      en: "A nourishing mask with Adriatic algae and almond oil, for hair tired of salt and sun.",
    },
    details: {
      hr: ["150 ml", "Ostaviti 10 minuta", "Veganski"],
      en: ["150 ml", "Leave on for 10 minutes", "Vegan"],
    },
  },
  {
    slug: "spa-ritual-za-dvoje",
    category: "voucher",
    name: { hr: "Spa ritual za dvoje", en: "Spa Ritual for Two" },
    origin: { hr: "Svi hoteli", en: "All hotels" },
    price: 180,
    image: img.massage,
    description: {
      hr: "Masaža od 60 minuta za dvije osobe, sauna i čaj od kadulje na terasi. Vrijedi godinu dana u svim našim spa centrima.",
      en: "A 60-minute massage for two, sauna access and sage tea on the terrace. Valid for one year at all our spas.",
    },
    details: {
      hr: ["2 osobe", "Vrijedi 12 mjeseci", "Digitalni ili tiskani bon"],
      en: ["2 guests", "Valid for 12 months", "Digital or printed voucher"],
    },
  },
  {
    slug: "degustacijska-vecera",
    category: "voucher",
    name: { hr: "Degustacijska večera", en: "Tasting Dinner" },
    origin: { hr: "Svi restorani", en: "All restaurants" },
    price: 240,
    image: img.fineDining,
    description: {
      hr: "Sedam sljedova od lokalnih namirnica uz sparivanje hrvatskih vina, za dvije osobe.",
      en: "Seven courses of local produce paired with Croatian wines, for two.",
    },
    details: {
      hr: ["2 osobe", "Sparivanje vina uključeno", "Vrijedi 12 mjeseci"],
      en: ["2 guests", "Wine pairing included", "Valid for 12 months"],
    },
  },
  {
    slug: "vikend-bijeg",
    category: "voucher",
    name: { hr: "Vikend bijeg", en: "Weekend Escape" },
    origin: { hr: "Po izboru", en: "Your choice" },
    price: 620,
    image: img.mountainBed,
    description: {
      hr: "Dvije noći za dvoje s doručkom, večerom dobrodošlice i kasnom odjavom u hotelu po izboru.",
      en: "Two nights for two with breakfast, a welcome dinner and late check-out at the hotel of your choice.",
    },
    details: {
      hr: ["2 noći, 2 osobe", "Doručak i večera", "Izvan srpnja i kolovoza"],
      en: ["2 nights, 2 guests", "Breakfast and dinner", "Outside July and August"],
    },
  },
  {
    slug: "poklon-bon",
    category: "voucher",
    name: { hr: "Poklon bon", en: "Gift Card" },
    origin: { hr: "Iznos po želji", en: "Any amount" },
    price: 50,
    priceFrom: true,
    image: img.terraceSea,
    description: {
      hr: "Iznos birate vi, a bon se može iskoristiti za smještaj, restorane, spa ili trgovinu.",
      en: "You choose the amount. It can be spent on stays, restaurants, spa or the shop.",
    },
    details: {
      hr: ["Od 50 €", "Vrijedi 24 mjeseca", "Personalizirana poruka"],
      en: ["From €50", "Valid for 24 months", "Personal message"],
    },
  },
];

export const productCategories: ProductCategory[] = ["wine", "spa", "voucher"];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
