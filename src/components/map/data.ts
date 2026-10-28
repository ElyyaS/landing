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
    name: "شعبه ۱",
    lat: 36.314298663318375,
    lng: 59.54235067409241,
  },
  {
    id: "b2",
    number: 2,
    name: "شعبه ۲",
    lat: 36.314298663318375,
    lng: 59.54235067409241,
  },
  {
    id: "b3",
    number: 3,
    name: "شعبه ۳",
    lat: 36.3257,
    lng: 59.5614,
  },
  {
    id: "b4",
    number: 4,
    name: "شعبه ۴",
    lat: 36.3224,
    lng: 59.561,
  },
  {
    id: "b5",
    number: 5,
    name: "شعبه ۵",
    lat: 36.34064015363503,
    lng: 59.485328580808826,
  },
  {
    id: "b6",
    number: 6,
    name: "شعبه ۶",
    lat: 36.34041300027939,
    lng: 59.48559508596698,
  },
  {
    id: "b7",
    number: 7,
    name: "شعبه ۷",
    lat: 36.340492878457994,
    lng: 59.486028931573266,
  },
  {
    id: "b8",
    number: 8,
    name: "شعبه ۸",
    lat: 36.2864,
    lng: 59.5266,
  },
  {
    id: "b9",
    number: 9,
    name: "شعبه ۹",
    lat: 36.29744389169848,
    lng: 59.567836164041665,
  },
  {
    id: "b10",
    number: 10,
    name: "شعبه ۱۰",
    lat: 36.27,
    lng: 59.629,
  },
  {
    id: "b11",
    number: 11,
    name: "شعبه ۱۱",
    lat: 36.259,
    lng: 59.5341,
  },
  {
    id: "b12",
    number: 12,
    name: "شعبه ۱۲",
    lat: 36.2585,
    lng: 59.5803,
  },
  {
    id: "b13",
    number: 13,
    name: "شعبه ۱۳",
    lat: 36.2503,
    lng: 59.6424,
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