import type { SkillGroup } from "./types";

/**
 * The Forge — skills as tools and craft, not numeric proficiency.
 * Add `note` to any skill to describe where/how it is used.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    loreLabel: "The Tongues",
    skills: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Python" },
    ],
  },
  {
    id: "frontend",
    title: "Front-end Development",
    loreLabel: "The Visible Craft",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "React" },
      { name: "Next.js" },
    ],
  },
  {
    id: "backend",
    title: "Back-end Development",
    loreLabel: "The Hidden Mechanisms",
    skills: [
      { name: "Node.js" },
      { name: "Express" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    loreLabel: "The Vaults",
    skills: [
      { name: "MongoDB" },
      { name: "PostgreSQL" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Environments",
    loreLabel: "The Workshop",
    skills: [
      { name: "Git" },
      { name: "Linux" },
    ],
  },
];
