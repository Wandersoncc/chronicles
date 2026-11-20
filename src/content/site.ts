/** Global site configuration and visual preferences. */
export const site = {
  title: "The Chronicles of a Developer",
  shortTitle: "Wanderson — Chronicles",
  description:
    "An immersive medieval-fantasy portfolio of Wanderson, Computer Science student and developer. Explore a world of skills, projects and study.",
  author: "Wanderson",
  /** Replace with the deployed origin for correct canonical/OG URLs. */
  url: "https://chronicles.example.com",
  locale: "en",
  keywords: [
    "Wanderson",
    "developer portfolio",
    "computer science",
    "web developer",
    "Next.js",
    "interactive portfolio",
  ],
} as const;

/** Visual preference defaults (user choices persist in localStorage). */
export const visualDefaults = {
  /** Start with the cinematic intro on first visit. */
  introEnabled: true,
  /** Particle density tier for performance scaling. */
  particles: "auto" as "auto" | "high" | "low" | "off",
} as const;
