import { img } from "./images";
import type { Localized } from "@/lib/i18n-utils";

export type Region = "istria" | "kvarner" | "lika" | "dalmatia";

export type Amenity =
  | "pool"
  | "spa"
  | "restaurant"
  | "beach"
  | "wifi"
  | "parking"
  | "gym"
  | "bike"
  | "pets"
  | "boat";

export type Room = {
  name: Localized;
  size: number;
  guests: number;
  price: number;
  image: string;
  bed: Localized;
};

export type Hotel = {
  slug: string;
  name: string;
  place: Localized;
  region: Region;
  phone: string;
  email: string;
  address: string;
  image: string;
  gallery: string[];
  tagline: Localized;
  intro: Localized;
  story: Localized;
  rooms: Room[];
  amenities: Amenity[];
  keys: number;
  /** Position on the stylised coast map, in SVG viewBox units (100 × 125) */
  map: { x: number; y: number };
  fromPrice: number;
};

export const hotels: Hotel[] = [
  {
    slug: "rovinj",
    name: "Villa Mulini",
    place: { hr: "Rovinj, Istra", en: "Rovinj, Istria" },
    region: "istria",
    phone: "+385 52 800 410",
    email: "mulini@adriaverde.example",
    address: "Obala Vladimira Nazora 12, 52210 Rovinj",
    image: img.rovinj,
    gallery: [img.rovinj, img.room1, img.wineVineyard, img.breakfast],
    tagline: {
      hr: "Bijela vila nad starim gradom, s pogledom na otočić Sv. Katarine.",
      en: "A white villa above the old town, looking out to St Catherine's island.",
    },
    intro: {
      hr: "Dvadeset i dvije sobe, vrt maslina i bazen koji se ljeti grije samo suncem. Do stare jezgre Rovinja stiže se pješice uz more za deset minuta.",
      en: "Twenty-two rooms, an olive garden and a pool warmed only by the summer sun. The old town of Rovinj is a ten-minute walk along the sea.",
    },
    story: {
      hr: "Kuću je 1911. sagradio rovinjski brodovlasnik za svoju obitelj. Mi smo je obnovili kamen po kamen, zadržali terrazzo podove i škure boje mora, a u konobu u prizemlju vratili istarske vinare. Uvečer se večera na terasi uz malvaziju iz Motovuna.",
      en: "A Rovinj shipowner built the house for his family in 1911. We restored it stone by stone, kept the terrazzo floors and sea-coloured shutters, and brought Istrian winemakers back to the ground-floor konoba. Evenings are for dinner on the terrace with a Malvazija from Motovun.",
    },
    rooms: [
      { name: { hr: "Soba Vrt", en: "Garden Room" }, size: 26, guests: 2, price: 210, image: img.room1, bed: { hr: "Bračni krevet", en: "King bed" } },
      { name: { hr: "Soba s pogledom na more", en: "Sea View Room" }, size: 30, guests: 2, price: 280, image: img.room3, bed: { hr: "Bračni krevet", en: "King bed" } },
      { name: { hr: "Apartman Katarina", en: "Katarina Suite" }, size: 52, guests: 3, price: 460, image: img.suite, bed: { hr: "Bračni krevet + sofa", en: "King bed + sofa" } },
    ],
    amenities: ["pool", "restaurant", "wifi", "bike", "parking", "pets"],
    keys: 22,
    map: { x: 7, y: 16 },
    fromPrice: 210,
  },
  {
    slug: "opatija",
    name: "Kvarner Palace",
    place: { hr: "Opatija, Kvarner", en: "Opatija, Kvarner" },
    region: "kvarner",
    phone: "+385 51 700 220",
    email: "kvarner@adriaverde.example",
    address: "Ulica Maršala Tita 88, 51410 Opatija",
    image: img.opatija,
    gallery: [img.opatija, img.room2, img.massage, img.poolNight],
    tagline: {
      hr: "Austrougarska elegancija na Lungomare šetnici.",
      en: "Habsburg-era elegance on the Lungomare promenade.",
    },
    intro: {
      hr: "Neoklasicistička palača iz 1896. s visokim stropovima, kamenim stubištem i spa centrom uređenim u nekadašnjoj zimskoj bašti.",
      en: "A neoclassical palace from 1896 with high ceilings, a stone staircase and a spa set in the former winter garden.",
    },
    story: {
      hr: "Opatija je bila zimovalište bečke aristokracije, a ova je kuća pamtila balove i lječilišne sezone. Danas nudimo sporije ritmove: kupanje u moru kod kamenih platoa, masažu s lovorovim uljem s Učke i čaj u četiri u biblioteci.",
      en: "Opatija was the winter retreat of Viennese aristocracy, and this house remembers its balls and spa seasons. Today we offer a slower rhythm: sea swims from the stone platforms, a bay-leaf oil massage from Mount Učka, and tea at four in the library.",
    },
    rooms: [
      { name: { hr: "Klasična soba", en: "Classic Room" }, size: 24, guests: 2, price: 190, image: img.room2, bed: { hr: "Bračni krevet", en: "Queen bed" } },
      { name: { hr: "Soba Lungomare", en: "Lungomare Room" }, size: 32, guests: 2, price: 260, image: img.room4, bed: { hr: "Bračni krevet", en: "King bed" } },
      { name: { hr: "Apartman Carska", en: "Imperial Suite" }, size: 64, guests: 4, price: 540, image: img.room6, bed: { hr: "2 spavaće sobe", en: "2 bedrooms" } },
    ],
    amenities: ["spa", "restaurant", "beach", "wifi", "gym", "parking"],
    keys: 48,
    map: { x: 21, y: 18 },
    fromPrice: 190,
  },
  {
    slug: "plitvice",
    name: "Lodge Korana",
    place: { hr: "Plitvička jezera, Lika", en: "Plitvice Lakes, Lika" },
    region: "lika",
    phone: "+385 53 610 330",
    email: "korana@adriaverde.example",
    address: "Rastovača 4, 53231 Plitvička Jezera",
    image: img.plitvice,
    gallery: [img.plitvice, img.room5, img.lake, img.mountainBed],
    tagline: {
      hr: "Drvena kuća u šumi, pet minuta od ulaza u Nacionalni park.",
      en: "A timber lodge in the forest, five minutes from the National Park entrance.",
    },
    intro: {
      hr: "Šesnaest soba od ariša i kamena, sauna s pogledom na krošnje i grijani vanjski bazen koji radi i kad padne snijeg.",
      en: "Sixteen rooms of larch and stone, a sauna looking into the treetops and a heated outdoor pool that stays open when it snows.",
    },
    story: {
      hr: "Lika je tiha i zelena, a jutra su ovdje hladna i u kolovozu. Prije otvaranja parka vodimo goste stazama uz jezera, kad su još prazne. Doručak je lički: škripavac, domaći pršut i palenta.",
      en: "Lika is quiet and green, and the mornings are cool even in August. We take guests along the lake trails before the park opens, while they are still empty. Breakfast is local: škripavac cheese, home-cured ham and polenta.",
    },
    rooms: [
      { name: { hr: "Šumska soba", en: "Forest Room" }, size: 28, guests: 2, price: 170, image: img.room5, bed: { hr: "Bračni krevet", en: "King bed" } },
      { name: { hr: "Obiteljska soba", en: "Family Room" }, size: 40, guests: 4, price: 240, image: img.room7, bed: { hr: "Bračni + 2 kreveta", en: "King + 2 singles" } },
      { name: { hr: "Kućica na rubu šume", en: "Forest Cabin" }, size: 55, guests: 3, price: 390, image: img.mountainBed, bed: { hr: "Bračni krevet + galerija", en: "King bed + loft" } },
    ],
    amenities: ["pool", "spa", "restaurant", "wifi", "parking", "pets"],
    keys: 16,
    map: { x: 42, y: 30 },
    fromPrice: 170,
  },
  {
    slug: "hvar",
    name: "Palmižana Retreat",
    place: { hr: "Hvar, Dalmacija", en: "Hvar, Dalmatia" },
    region: "dalmatia",
    phone: "+385 21 740 550",
    email: "hvar@adriaverde.example",
    address: "Put Križa 7, 21450 Hvar",
    image: img.hvar,
    gallery: [img.hvar, img.room3, img.deckLoungers, img.spaOil],
    tagline: {
      hr: "Palme, lavanda i najsunčaniji otok na Jadranu.",
      en: "Palms, lavender and the sunniest island on the Adriatic.",
    },
    intro: {
      hr: "Bijeli paviljoni oko bazena, privatni brod za Pakleni otoci i spa koji radi s lavandom iz Velog Grablja.",
      en: "White pavilions around the pool, a private boat to the Pakleni islands and a spa that works with lavender from Velo Grablje.",
    },
    story: {
      hr: "Hvar ljeti zna biti glasan. Mi smo na mirnoj strani zaljeva, iznad grada, gdje se čuju samo cvrčci. Ujutro brodom vozimo goste na Palmižanu, a vraćamo ih na vrijeme za zalazak sunca i večeru od lokalne ribe.",
      en: "Hvar can be loud in summer. We sit on the quiet side of the bay, above the town, where all you hear are cicadas. In the morning our boat takes guests to Palmižana and brings them back in time for sunset and a dinner of local fish.",
    },
    rooms: [
      { name: { hr: "Paviljon Lavanda", en: "Lavender Pavilion" }, size: 30, guests: 2, price: 320, image: img.room3, bed: { hr: "Bračni krevet", en: "King bed" } },
      { name: { hr: "Paviljon uz bazen", en: "Poolside Pavilion" }, size: 34, guests: 2, price: 380, image: img.room1, bed: { hr: "Bračni krevet", en: "King bed" } },
      { name: { hr: "Vila Pakleni", en: "Pakleni Villa" }, size: 90, guests: 5, price: 820, image: img.palmPool, bed: { hr: "3 spavaće sobe", en: "3 bedrooms" } },
    ],
    amenities: ["pool", "spa", "restaurant", "beach", "boat", "wifi"],
    keys: 30,
    map: { x: 48, y: 72 },
    fromPrice: 320,
  },
  {
    slug: "dubrovnik",
    name: "Ploče Residence",
    place: { hr: "Dubrovnik, Dalmacija", en: "Dubrovnik, Dalmatia" },
    region: "dalmatia",
    phone: "+385 20 600 880",
    email: "dubrovnik@adriaverde.example",
    address: "Frana Supila 21, 20000 Dubrovnik",
    image: img.dubrovnik,
    gallery: [img.dubrovnik, img.room6, img.terraceSea, img.fineDining],
    tagline: {
      hr: "Pogled na zidine i Lokrum iz svake sobe.",
      en: "Views of the city walls and Lokrum from every room.",
    },
    intro: {
      hr: "Kamena kuća na Pločama, tri minute hoda od Vrata od Ploča. Terasa restorana visi nad morem, a ispod nje je privatno kupalište.",
      en: "A stone house in Ploče, three minutes' walk from the Ploče Gate. The restaurant terrace hangs over the sea, with a private bathing spot below.",
    },
    story: {
      hr: "Dubrovnik je najljepši rano ujutro i kasno navečer, kad se grad isprazni. Naš concierge zna kad se ide na zidine, koji se konobari sjećaju vašeg imena i kojim se brodom stiže na Koločep prije svih drugih.",
      en: "Dubrovnik is at its best early in the morning and late at night, once the crowds have gone. Our concierge knows when to walk the walls, which waiters will remember your name, and which boat reaches Koločep before anyone else.",
    },
    rooms: [
      { name: { hr: "Soba Lokrum", en: "Lokrum Room" }, size: 25, guests: 2, price: 360, image: img.room6, bed: { hr: "Bračni krevet", en: "King bed" } },
      { name: { hr: "Soba sa zidinama", en: "City Walls Room" }, size: 31, guests: 2, price: 440, image: img.room4, bed: { hr: "Bračni krevet", en: "King bed" } },
      { name: { hr: "Apartman Ploče", en: "Ploče Suite" }, size: 70, guests: 4, price: 960, image: img.suite, bed: { hr: "2 spavaće sobe", en: "2 bedrooms" } },
    ],
    amenities: ["restaurant", "beach", "spa", "wifi", "gym", "boat"],
    keys: 19,
    map: { x: 77, y: 91 },
    fromPrice: 360,
  },
];

export const regions: Region[] = ["istria", "kvarner", "lika", "dalmatia"];

export function getHotel(slug: string) {
  return hotels.find((h) => h.slug === slug);
}
