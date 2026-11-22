/**
 * Shared content types for The Chronicles of a Developer.
 * The entire portfolio is data-driven: edit the files in `src/content`
 * to change copy, projects, skills, education and links without touching UI.
 *
 * Fields marked PLACEHOLDER are safe defaults the owner should replace.
 * Never present placeholder content as a verified fact.
 */

export type RegionId =
  | "origins"
  | "forge"
  | "archives"
  | "academy"
  | "messengers-hall";

export interface MapPoint {
  /** 0–100 percentage coordinates on the map canvas. */
  x: number;
  y: number;
}

export interface Region {
  id: RegionId;
  /** Slug used in the URL, e.g. /realm/origins */
  slug: string;
  /** Diegetic (in-world) name, e.g. "The Origins". */
  title: string;
  /** Plain-language section name for accessibility, e.g. "About me". */
  plainName: string;
  /** One-line description shown on hover. */
  tagline: string;
  /** Position of the marker on the map. */
  marker: MapPoint;
  /** Hex accent used for the region's lighting mood. */
  mood: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  /** Short narrative paragraphs for The Origins. */
  story: string[];
  interests: string[];
  location?: string;
  avatarAlt: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  /** Diegetic label, e.g. "The Smith's Tongues". */
  loreLabel: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  /** Free-form note: how/where it's used. No invented proficiency levels. */
  note?: string;
}

export interface Project {
  id: string;
  title: string;
  /** Diegetic label for the archive book spine. */
  loreLabel: string;
  summary: string;
  description: string[];
  /** High-level goals of the project (optional manuscript page). */
  objectives?: string[];
  /** Notable features/functionalities (optional manuscript page). */
  features?: string[];
  tech: string[];
  challenges?: string[];
  /** null when there is no public link yet — never fabricate URLs. */
  repoUrl: string | null;
  demoUrl: string | null;
  /** Spine colour for the bookshelf. */
  spine: string;
  /** Optional cover art path (in /public). Falls back to a painted scene. */
  cover?: string;
  /** Leather tone of the binding, for visual variety. */
  leather?: "oxblood" | "forest" | "midnight" | "tan" | "umber";
  /** Scene painted on the cover when no image is supplied. */
  coverScene?: "ruins" | "oak" | "ship" | "mountain" | "castle" | "bridge" | "moon" | "windmill";
  /** true when details are placeholders awaiting real data. */
  placeholder?: boolean;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  institution?: string;
  description: string;
  kind: "degree" | "course" | "milestone";
  placeholder?: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  /** null when not yet provided. */
  href: string | null;
  icon: "github" | "linkedin" | "mail" | "scroll" | "file";
  placeholder?: boolean;
}

export interface Discovery {
  id: string;
  /** Where the secret hides, for internal reference. */
  location: RegionId | "map" | "intro";
  title: string;
  message: string;
}
