import { img } from "./images";
import type { Localized } from "@/lib/i18n-utils";

export type Article = {
  slug: string;
  date: string;
  category: Localized;
  title: Localized;
  excerpt: Localized;
  image: string;
  readMinutes: number;
  body: Localized<string[]>;
};

export const articles: Article[] = [
  {
    slug: "istra-u-sezoni-tartufa",
    date: "2026-10-14",
    category: { hr: "Gastronomija", en: "Food" },
    title: { hr: "Istra u sezoni bijelog tartufa", en: "Istria in white truffle season" },
    excerpt: {
      hr: "Od listopada do prosinca Motovunska šuma miriše drugačije. Krenuli smo u zoru s tragačem Mirkom i njegovom kujicom Lunom.",
      en: "From October to December the Motovun forest smells different. We set out at dawn with truffle hunter Mirko and his dog Luna.",
    },
    image: img.wineVineyard,
    readMinutes: 6,
    body: {
      hr: [
        "Magla se još drži doline Mirne kad Mirko otvori prtljažnik i pusti Lunu. Ona odmah zna kamo ide. Mirko kaže da je bijeli tartuf hirovit: treba mu kiša u pravo vrijeme, hladne noći i malo sreće.",
        "Nakon dva sata imamo tri gomolja, svaki veličine oraha. Mirko ih umota u papirnati ručnik i stavi u staklenku s rižom. Tako putuju do naše kuhinje u Villi Mulini, gdje ih chef Ana iste večeri nariba preko domaćih fuži s maslacem.",
        "Ako dolazite u ovo doba, rezervirajte izlet barem tjedan dana unaprijed. Šuma je ista kao i prije stotinu godina, a tragača ima sve manje.",
      ],
      en: [
        "Mist still hangs over the Mirna valley when Mirko opens the boot and lets Luna out. She knows exactly where to go. Mirko says the white truffle is capricious: it needs rain at the right time, cold nights and a bit of luck.",
        "Two hours later we have three truffles, each the size of a walnut. Mirko wraps them in kitchen paper and puts them in a jar of rice. That is how they travel to our kitchen at Villa Mulini, where chef Ana shaves them that same evening over hand-rolled fuži with butter.",
        "If you visit this time of year, book the outing at least a week ahead. The forest is the same as it was a century ago, but there are fewer hunters every year.",
      ],
    },
  },
  {
    slug: "plitvice-prije-gomile",
    date: "2026-09-02",
    category: { hr: "Putovanja", en: "Travel" },
    title: { hr: "Plitvice prije sedam ujutro", en: "Plitvice before seven in the morning" },
    excerpt: {
      hr: "Kako vidjeti najpoznatija jezera u Hrvatskoj bez ijednog selfie štapa u kadru.",
      en: "How to see Croatia's most famous lakes without a single selfie stick in the frame.",
    },
    image: img.lake,
    readMinutes: 4,
    body: {
      hr: [
        "Ulaz 1 otvara se u sedam, ali mi krećemo u šest i trideset, kad se kroz bukve još čuju samo slapovi. Gornja jezera najbolje je obići prva, dok sunce ne dođe iznad kanjona.",
        "Ponesite toplu jaknu i u kolovozu. Voda je hladna, staze su vlažne, a zrak miriše na mahovinu. Do devet ste natrag u Lodge Korani na doručku, upravo kad stižu prvi autobusi.",
      ],
      en: [
        "Entrance 1 opens at seven, but we leave at six-thirty, when all you hear through the beech trees is the waterfalls. Start with the Upper Lakes, before the sun clears the canyon.",
        "Bring a warm jacket, even in August. The water is cold, the boardwalks are damp and the air smells of moss. By nine you are back at Lodge Korana for breakfast, just as the first coaches arrive.",
      ],
    },
  },
  {
    slug: "lavanda-velo-grablje",
    date: "2026-07-18",
    category: { hr: "Wellness", en: "Wellness" },
    title: { hr: "Lavanda iz Velog Grablja", en: "The lavender of Velo Grablje" },
    excerpt: {
      hr: "U napuštenom selu iznad Hvara nekoliko obitelji ponovno destilira lavandu na stari način.",
      en: "In an almost-abandoned village above Hvar, a few families are distilling lavender the old way again.",
    },
    image: img.spaOil,
    readMinutes: 5,
    body: {
      hr: [
        "Velo Grablje je nekad bilo središte hvarske lavande. Krajem prošlog stoljeća polja su zarasla, a kuće su se ispraznile. Danas nekoliko obitelji svake godine u lipnju ponovno bere i destilira.",
        "Njihovo ulje koristimo u svim tretmanima u Palmižana Retreatu, a možete ga kupiti i u našoj trgovini. Svaka bočica nosi ime obitelji koja ju je napunila.",
      ],
      en: [
        "Velo Grablje was once the heart of Hvar's lavender trade. Late last century the fields went wild and the houses emptied. Today a handful of families harvest and distil again every June.",
        "We use their oil in every treatment at Palmižana Retreat, and you can buy it in our shop. Each bottle carries the name of the family who filled it.",
      ],
    },
  },
  {
    slug: "dubrovnik-izvan-sezone",
    date: "2026-03-05",
    category: { hr: "Putovanja", en: "Travel" },
    title: { hr: "Dubrovnik izvan sezone", en: "Dubrovnik out of season" },
    excerpt: {
      hr: "Ožujak na Stradunu: kamen se grije na suncu, konobari imaju vremena za razgovor, a zidine su samo vaše.",
      en: "March on the Stradun: warm stone in the sun, waiters with time to talk, and the walls all to yourself.",
    },
    image: img.dubrovnik,
    readMinutes: 5,
    body: {
      hr: [
        "Zimi Dubrovnik pripada Dubrovčanima. Na Pilama se igra balote, u Gradskoj kavani čita se novine, a na Lokrum vozi jedan brod dnevno.",
        "To je vrijeme kad u Ploče Residence dolaze gosti koji su grad već vidjeli ljeti i sad ga žele upoznati. Preporučujemo šetnju zidinama u podne, kad sunce najjače grije, i ručak od kamenica u Stonu.",
      ],
      en: [
        "In winter Dubrovnik belongs to its people. There are games of boules at Pile, newspapers at the Gradska kavana, and a single daily boat to Lokrum.",
        "This is when guests who have seen the city in summer come to Ploče Residence to actually get to know it. We recommend walking the walls at noon, when the sun is warmest, and an oyster lunch in Ston.",
      ],
    },
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
