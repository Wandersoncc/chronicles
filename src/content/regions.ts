import type { Region } from "./types";

/**
 * The five regions of The Realm. Map coordinates are percentages
 * relative to the map canvas (0 = left/top, 100 = right/bottom).
 */
export const regions: Region[] = [
  {
    id: "origins",
    slug: "origins",
    title: "The Origins",
    plainName: "About me",
    tagline: "A quiet village where the journey first began.",
    marker: { x: 24, y: 64 },
    mood: "#c3a46a",
  },
  {
    id: "forge",
    slug: "forge",
    title: "The Forge",
    plainName: "Skills",
    tagline: "Where tools and craft are tempered in fire.",
    marker: { x: 46, y: 40 },
    mood: "#d98a4a",
  },
  {
    id: "archives",
    slug: "archives",
    title: "The Archives",
    plainName: "Projects",
    tagline: "A hall of books, each one a work completed.",
    marker: { x: 68, y: 58 },
    mood: "#8a7fb0",
  },
  {
    id: "academy",
    slug: "academy",
    title: "The Academy",
    plainName: "Education",
    tagline: "An observatory of study and discovery.",
    marker: { x: 58, y: 22 },
    mood: "#6fb0c3",
  },
  {
    id: "messengers-hall",
    slug: "messengers-hall",
    title: "The Messenger's Hall",
    plainName: "Contact",
    tagline: "A tower from which words travel far.",
    marker: { x: 82, y: 32 },
    mood: "#c36a7f",
  },
];

export const regionBySlug = (slug: string): Region | undefined =>
  regions.find((r) => r.slug === slug);
