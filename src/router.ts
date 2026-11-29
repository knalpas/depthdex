import { getArea } from "./data/areas";
import { getSpecies } from "./data/species";
import type { DiveAreaId, View } from "./types";

export function parseHash(hash = window.location.hash): View {
  const raw = hash.replace(/^#/, "") || "/";
  const [path, qs] = raw.split("?");
  const parts = path.split("/").filter(Boolean);

  if (parts.length === 0) return { name: "home" };
  if (parts[0] === "areas" && parts[1] && getArea(parts[1])) {
    return { name: "area", id: parts[1] as DiveAreaId };
  }
  if (parts[0] === "areas") return { name: "areas" };
  if (parts[0] === "species" && parts[1] && getSpecies(parts[1])) {
    return { name: "species", id: parts[1] };
  }
  if (parts[0] === "identify") return { name: "identify" };
  if (parts[0] === "search") {
    return { name: "search", q: new URLSearchParams(qs ?? "").get("q") ?? "" };
  }
  return { name: "home" };
}

export function toHash(view: View): string {
  switch (view.name) {
    case "home":
      return "#/";
    case "areas":
      return "#/areas";
    case "area":
      return `#/areas/${view.id}`;
    case "species":
      return `#/species/${view.id}`;
    case "identify":
      return "#/identify";
    case "search":
      return `#/search?q=${encodeURIComponent(view.q)}`;
  }
}
