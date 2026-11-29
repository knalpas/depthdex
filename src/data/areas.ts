import type { DiveArea } from "../types";

export const AREAS: DiveArea[] = [
  {
    id: "caribbean",
    name: "Caribbean",
    region: "Western Atlantic",
    blurb: "Wall dives, wrecks and sand flats with eagle rays, turtles and southern stingrays.",
    cover: "eagle-ray",
  },
  {
    id: "red-sea",
    name: "Red Sea",
    region: "Egypt · Sudan · Saudi Arabia",
    blurb: "Hard-coral gardens, anthias clouds and offshore reefs with oceanic sharks.",
    cover: "anthias",
  },
  {
    id: "mediterranean",
    name: "Mediterranean",
    region: "Southern Europe",
    blurb: "Clear rocky reefs and seagrass: dusky groupers, octopus, cuttlefish and nudibranchs.",
    cover: "grouper",
  },
  {
    id: "maldives",
    name: "Maldives",
    region: "Indian Ocean",
    blurb: "Channel drifts and cleaning stations with mantas, reef sharks and whale sharks.",
    cover: "manta-ray",
  },
  {
    id: "great-barrier",
    name: "Great Barrier Reef",
    region: "Queensland, Australia",
    blurb: "Ribbon reefs and bommies with turtles, Maori wrasse and big schools of fish.",
    cover: "green-turtle",
  },
  {
    id: "coral-triangle",
    name: "Coral Triangle",
    region: "Indonesia · Philippines",
    blurb: "The richest reefs on Earth. Muck diving for frogfish, nudibranchs and cuttlefish.",
    cover: "frogfish",
  },
  {
    id: "galapagos",
    name: "Galápagos",
    region: "Eastern Pacific",
    blurb: "Cold upwellings with hammerhead schools, playful sea lions and whale sharks.",
    cover: "hammerhead",
  },
  {
    id: "hawaii",
    name: "Hawaii",
    region: "Central Pacific",
    blurb: "Lava reefs with green turtles, spinner dolphins, morays and night manta dives.",
    cover: "moray-eel",
  },
];

export function getArea(id: string): DiveArea | undefined {
  return AREAS.find((a) => a.id === id);
}
