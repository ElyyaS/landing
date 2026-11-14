export type Branch = {
  id: string;
  name: string;
  number?: number;
  phone?: string;
  address?: string;
  lat: number;
  lng: number;
  mapUrl?: string;
};

export type LandmarkKind = "city" | "mountain" | "park" | "haram" | "building" | "dot";

export type Landmark = {
  id: string;
  kind: LandmarkKind;
  lat: number;
  lng: number;
  label?: string;
  sublabel?: string;
};
