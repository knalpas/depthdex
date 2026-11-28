import type { DiveArea } from "../types";

export const AREAS: DiveArea[] = [
  {
    id: "caribbean",
    name: "Caribbean",
    region: "Western Atlantic",
    blurb: "Turquoise walls, wrecks, and turtles that cruise past like they own the place.",
    water: "#0b6e7a",
    accent: "#5eead4",
  },
  {
    id: "red-sea",
    name: "Red Sea",
    region: "Northeast Africa",
    blurb: "Hard coral gardens, anthias clouds, and sharks that keep your head on a swivel.",
    water: "#0a4f6b",
    accent: "#38bdf8",
  },
  {
    id: "mediterranean",
    name: "Mediterranean",
    region: "Southern Europe",
    blurb: "Clear blue amphitheaters, groupers in caves, and the odd curious dolphin.",
    water: "#1d4e89",
    accent: "#93c5fd",
  },
  {
    id: "maldives",
    name: "Maldives",
    region: "Indian Ocean",
    blurb: "Channel drifts thick with rays, reef sharks, and neon anthias rivers.",
    water: "#0369a1",
    accent: "#67e8f9",
  },
  {
    id: "great-barrier",
    name: "Great Barrier Reef",
    region: "Australia",
    blurb: "Ribbon reefs, bommies, and a living library of Indo-Pacific colour.",
    water: "#0e7490",
    accent: "#99f6e4",
  },
  {
    id: "coral-triangle",
    name: "Coral Triangle",
    region: "Indonesia · Philippines",
    blurb: "The densest reef biodiversity on Earth — muck magic and macro heaven.",
    water: "#115e59",
    accent: "#5eead4",
  },
  {
    id: "galapagos",
    name: "Galápagos",
    region: "Eastern Pacific",
    blurb: "Hammerheads in the blue, sea lions in your face, and cold upwellings full of life.",
    water: "#164e63",
    accent: "#7dd3fc",
  },
  {
    id: "hawaii",
    name: "Hawaiʻi",
    region: "Central Pacific",
    blurb: "Lava tubes, spinner dolphins, and green turtles grazing on the shallows.",
    water: "#0c4a6e",
    accent: "#22d3ee",
  },
];

export function getArea(id: string): DiveArea | undefined {
  return AREAS.find((a) => a.id === id);
}
