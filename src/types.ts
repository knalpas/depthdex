export type DangerLevel = "harmless" | "caution" | "hazard";

export type DiveAreaId =
  | "caribbean"
  | "red-sea"
  | "mediterranean"
  | "maldives"
  | "great-barrier"
  | "coral-triangle"
  | "galapagos"
  | "hawaii";

export interface DiveArea {
  id: DiveAreaId;
  name: string;
  region: string;
  blurb: string;
  /** Species whose photo represents the area */
  cover: string;
}

/**
 * How widely the sign is recognised. Fish signals are not standardised by
 * any training agency, so the guide is explicit about which are near-universal.
 */
export type SignConsensus = "universal" | "common" | "regional";

export interface HandSign {
  name: string;
  hand: string;
  /** Illustration file in public/signs/ */
  art: string;
  placeLabel: string;
  move: string;
  consensus: SignConsensus;
  variant?: string;
}

export type SignFamily = "shark" | "ray" | "turtle" | "cephalopod" | "fish" | "invertebrate" | "mammal";

export interface Species {
  id: string;
  number: number;
  commonName: string;
  scientificName: string;
  family: SignFamily;
  areas: DiveAreaId[];
  depthRange: string;
  size: string;
  danger: DangerLevel;
  tip: string;
  about: string;
  handSign: HandSign;
}

export type View =
  | { name: "home" }
  | { name: "areas" }
  | { name: "area"; id: DiveAreaId }
  | { name: "species"; id: string }
  | { name: "signs" }
  | { name: "identify" }
  | { name: "credits" };
