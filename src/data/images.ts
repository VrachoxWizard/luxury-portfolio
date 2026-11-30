/**
 * Every photograph used on the site, in one place.
 * Source: Unsplash (https://unsplash.com/license), served through next/image.
 */
const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;

export const img = {
  // Hero & brand
  heroPool: u("1540541338287-41700207dee6"),
  terraceSea: u("1559339352-11d035aa65de"),
  infinityDeck: u("1584132967334-10e028bd69f7"),
  deckLoungers: u("1582719508461-905c673771fd"),
  poolNight: u("1571896349842-33c89424de2d"),
  palmPool: u("1600011689032-8b628b8a8747"),

  // Hotels
  rovinj: u("1564501049412-61c2a3083791"),
  opatija: u("1542314831-068cd1dbfeeb"),
  plitvice: u("1566073771259-6a8506099945"),
  hvar: u("1551882547-ff40c63fe5fa"),
  dubrovnik: u("1555990793-da11153b2473"),

  // Rooms
  room1: u("1505693416388-ac5ce068fe85"),
  room2: u("1559599238-308793637427"),
  room3: u("1578683010236-d716f9a3f461"),
  room4: u("1590490360182-c33d57733427"),
  room5: u("1611892440504-42a792e24d32"),
  room6: u("1618773928121-c32242e63f39"),
  room7: u("1631049307264-da0ec9d70304"),
  suite: u("1522708323590-d24dbb6b0267"),

  // Food & wine
  fineDining: u("1414235077428-338989a2e8c0"),
  sharingPlates: u("1504674900247-0877df9cc836"),
  breakfast: u("1482049016688-2d3e1b311543"),
  salad: u("1540189549336-e6e99c3679fe"),
  pizza: u("1565299624946-b28f40a0ae38"),
  restaurantDark: u("1517248135467-4c7edcad34c4"),
  restaurantLight: u("1555396273-367ea4eb4db5"),
  bar: u("1543007630-9710e4a00a20"),
  wineGrapes: u("1474722883778-792e7990302f"),
  winePour: u("1553361371-9b22f78e8b1d"),
  wineToast: u("1510812431401-41d2bd2722f3"),
  wineVineyard: u("1506377247377-2a5b3b417ebb"),
  wineTasting: u("1515169067868-5387ec356754"),

  // Spa
  massage: u("1544161515-4ab6ce6db874"),
  facial: u("1512290923902-8a9f81dc236c"),
  facialMask: u("1570172619644-dfd03ed5d881"),
  spaTowels: u("1540555700478-4be289fbecef"),
  spaOil: u("1515377905703-c4788e51af15"),
  soaps: u("1600857544200-b2f666a9a2ec"),
  cream: u("1556228578-0d85b1a4d571"),
  hairMask: u("1608248543803-ba4f8c70ae0b"),

  // Escape & nature
  mountainBed: u("1596394516093-501ba68a0ba6"),
  beachSunrise: u("1507525428034-b723cf961d3e"),
  traveller: u("1473625247510-8ceb1760943f"),
  lake: u("1501785888041-af3ef285b470"),

  // Events & work
  weddingTent: u("1464366400600-7168b8af9bc3"),
  longTable: u("1511795409834-ef04bbd61622"),
  banquet: u("1519167758481-83f550bb49b3"),
  balloons: u("1530103862676-de8c9debad1d"),
  confetti: u("1492684223066-81342ee5ff30"),
  friendsDinner: u("1528605248644-14dd04022da1"),
  conference: u("1540575467063-178a50c2df87"),
  workshop: u("1556761175-5973dc0f32e7"),
  meetingSpace: u("1497366216548-37526070297c"),
  team: u("1600880292203-757bb62b4baf"),
} as const;

export type ImageKey = keyof typeof img;
