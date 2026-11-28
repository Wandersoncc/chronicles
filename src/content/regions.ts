import type { Region } from "./types";

/**
 * The five regions of The Realm. Marker coordinates are percentages relative
 * to the map image (mapa.png), measured to sit exactly on the painted
 * navigation markers. `mood` matches each marker's colour.
 *
 *   gold  → Origins   · orange → Forge    · blue → Academy
 *   purple→ Archives  · red    → Messenger's Hall
 */
export const regions: Region[] = [
  {
    id: "origins",
    slug: "origins",
    title: "The Origins",
    plainName: "About me",
    tagline: "A quiet village where the journey first began.",
    marker: { x: 23.5, y: 55.8 },
    mood: "#e3cd78",
  },
  {
    id: "forge",
    slug: "forge",
    title: "The Forge",
    plainName: "Skills",
    tagline: "Where tools and craft are tempered in fire.",
    marker: { x: 49.5, y: 49.7 },
    mood: "#e18c28",
  },
  {
    id: "academy",
    slug: "academy",
    title: "The Academy",
    plainName: "Education",
    tagline: "An observatory of study among the high peaks.",
    marker: { x: 58.5, y: 18.7 },
    mood: "#3c96be",
  },
  {
    id: "archives",
    slug: "archives",
    title: "The Archives",
    plainName: "Projects",
    tagline: "Ancient ruins where each work is kept as a book.",
    marker: { x: 66.0, y: 57.2 },
    mood: "#785fa5",
  },
  {
    id: "messengers-hall",
    slug: "messengers-hall",
    title: "The Messenger's Hall",
    plainName: "Contact",
    tagline: "A far tower from which words travel wide.",
    marker: { x: 75.3, y: 31.4 },
    mood: "#c83737",
  },
];

export const regionBySlug = (slug: string): Region | undefined =>
  regions.find((r) => r.slug === slug);
