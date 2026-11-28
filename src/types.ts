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
  water: string;
  accent: string;
}

export interface HandSign {
  name: string;
  howTo: string;
  /** CSS keyframes variant for the SVG demo */
  motion: "fin" | "swim" | "wave" | "snap" | "wiggle" | "chomp" | "inflate" | "point";
}

export interface Species {
  id: string;
  commonName: string;
  scientificName: string;
  areas: DiveAreaId[];
  depthRange: string;
  size: string;
  danger: DangerLevel;
  tip: string;
  about: string;
  handSign: HandSign;
  /** Hue for the silhouette wash */
  hue: number;
  silhouette: "shark" | "ray" | "turtle" | "eel" | "reef" | "octopus" | "jelly" | "mammal";
}

export type View =
  | { name: "home" }
  | { name: "areas" }
  | { name: "area"; id: DiveAreaId }
  | { name: "species"; id: string }
  | { name: "identify" }
  | { name: "search"; q: string };
