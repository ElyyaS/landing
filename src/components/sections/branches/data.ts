import type { Branch, Landmark } from "./types";

export const BBOX = {
  west: 59.35,
  south: 36.15,
  east: 59.78,
  north: 36.46,
};

const midLat = (((BBOX.south + BBOX.north) / 2) * Math.PI) / 180;

export const WORLD = {
  width: 1000,
  height: Math.round(
    (1000 * (BBOX.north - BBOX.south)) /
      ((BBOX.east - BBOX.west) * Math.cos(midLat)),
  ),
};

export function project(lat: number, lng: number) {
  return {
    x: ((lng - BBOX.west) / (BBOX.east - BBOX.west)) * WORLD.width,
    y: ((BBOX.north - lat) / (BBOX.north - BBOX.south)) * WORLD.height,
  };
}

export const DEFAULT_BRANCHES: Branch[] = [
  {
    id: "b1",
    number: 1,
    name: "واحد ۱ مدارس بعثت",
    phone: "05136024448",
    address: "بلوار آزادی، نبش آزادی ۷",
    lat: 36.31726760304301,
    lng: 59.54161205001955,
  },
  {
    id: "b2",
    number: 2,
    name: "واحد ۲ مدارس بعثت",
    phone: "05136024560",
    address: "بلوار آزادی، نبش آزادی ۷",
    lat: 36.31726760304301,
    lng: 59.54161205001955,
  },
  {
    id: "b3",
    number: 3,
    name: "واحد ۳ مدارس بعثت",
    phone: "05136090798",
    address: "بلوار ملک‌آباد، نبش ملک‌آباد ۳۳",
    lat: 36.31182351832315,
    lng: 59.545921424785064,
  },
  {
    id: "b4",
    number: 4,
    name: "واحد ۴ مدارس بعثت",
    phone: "05138905253",
    address: "بلوار صدف، صدف ۶",
    lat: 36.33088257949732,
    lng: 59.492473325538214,
  },
  {
    id: "b5",
    number: 5,
    name: "واحد ۵ مدارس بعثت",
    phone: "05138662094",
    address: "بلوار معلم، معلم ۷۱، شهید ستاری ۱۳، مجتمع آموزشی بعثت",
    lat: 36.34072847291577,
    lng: 59.4853251427447,
  },
  {
    id: "b6",
    number: 6,
    name: "واحد ۶ مدارس بعثت",
    phone: "05138681999",
    address: "بلوار معلم، معلم ۷۱، شهید ستاری ۱۳، مجتمع آموزشی بعثت",
    lat: 36.34029888394684,
    lng: 59.48595631594827,
  },
  {
    id: "b7",
    number: 7,
    name: "واحد ۷ مدارس بعثت",
    phone: "05138670333",
    address: "بلوار معلم، معلم ۷۱، شهید ستاری ۱۳، مجتمع آموزشی بعثت",
    lat: 36.34057023619822,
    lng: 59.485756822011865,
  },
  {
    id: "b8",
    number: 8,
    name: "واحد ۸ مدارس بعثت",
    phone: "05135019059",
    address: "بلوار فارغ‌التحصیلان، فارغ‌التحصیلان ۵",
    lat: 36.33955854338229,
    lng: 59.470658803299244,
  },
  {
    id: "b9",
    number: 9,
    name: "واحد ۹ مدارس بعثت",
    phone: "05138403998",
    address: "بلوار احمدآباد، ابوذر غفاری ۴",
    lat: 36.295649344563564,
    lng: 59.56419658379003,
  },
  {
    id: "b10",
    number: 10,
    name: "واحد ۱۰ مدارس بعثت",
    phone: "05135094949",
    address: "بلوار دندانپزشکان، دندانپزشکان ۱۲",
    lat: 36.340863178958955,
    lng: 59.47329122624524,
  },
  {
    id: "b11",
    number: 11,
    name: "واحد ۱۱ مدارس بعثت",
    phone: "05135014138",
    address: "بلوار وکیل‌آباد، بین وکیل‌آباد ۶۵ و ۶۷",
    lat: 36.335912435022735,
    lng: 59.47543251945487,
  },
  {
    id: "b12",
    number: 12,
    name: "شعبه ۱۲",
    lat: 36.335740284965624,
    lng: 59.47620571629099,
  },
  {
    id: "b13",
    number: 13,
    name: "شعبه ۱۳",
    lat: 36.331104425283385,
    lng: 59.49258360139395,
  },
];

export const DEFAULT_LANDMARKS: Landmark[] = [
  {
    id: "city",
    kind: "city",
    lat: 36.2975,
    lng: 59.565,
    label: "مشهد",
    sublabel: "Mashhad",
  },
  {
    id: "haram",
    kind: "haram",
    lat: 36.28798,
    lng: 59.61575,
    label: "حرم مطهر",
    sublabel: "امام رضا (ع)",
  },
  {
    id: "kuhsangi",
    kind: "mountain",
    lat: 36.27972,
    lng: 59.55828,
    label: "کوهسنگی",
  },
  {
    id: "mellat",
    kind: "park",
    lat: 36.32092,
    lng: 59.53744,
    label: "بوستان ملت",
  },
];

export function googleMapsUrl(branch: Branch) {
  return (
    branch.mapUrl ??
    `https://www.google.com/maps/search/?api=1&query=${branch.lat},${branch.lng}`
  );
}
