import type { SkillGroup } from "./types";

/**
 * The Forge — skills as artefacts of the craft, not numeric proficiency.
 * `slug` is a simple-icons brand slug. `note` describes how/where a tool is
 * used (honest, no invented levels). `related` links to project ids.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    loreLabel: "The Tongues",
    skills: [
      {
        name: "JavaScript",
        slug: "javascript",
        note: "The common tongue of the web, used across front-end and back-end work.",
        related: ["rest-api-node-express"],
      },
      {
        name: "TypeScript",
        slug: "typescript",
        note: "JavaScript with types; my default for building reliable interfaces.",
        related: ["web-app-database"],
      },
      {
        name: "Python",
        slug: "python",
        note: "For scripting, data and image-processing work.",
        related: ["river-plastic-detection"],
      },
    ],
  },
  {
    id: "frontend",
    title: "Front-end Development",
    loreLabel: "The Visible Craft",
    skills: [
      { name: "HTML", slug: "html5", note: "Semantic structure and accessible markup." },
      { name: "CSS", slug: "css3", note: "Layout, motion and responsive design." },
      {
        name: "React",
        slug: "react",
        note: "Component-based interfaces and interactive UI.",
        related: ["web-app-database"],
      },
      {
        name: "Next.js",
        slug: "nextdotjs",
        note: "Full-stack React framework — this very portfolio runs on it.",
      },
    ],
  },
  {
    id: "backend",
    title: "Back-end Development",
    loreLabel: "The Hidden Mechanisms",
    skills: [
      {
        name: "Node.js",
        slug: "nodedotjs",
        note: "Server-side JavaScript runtime for APIs and tooling.",
        related: ["rest-api-node-express", "web-app-database"],
      },
      {
        name: "Express",
        slug: "express",
        note: "Minimal framework for building HTTP APIs.",
        related: ["rest-api-node-express"],
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    loreLabel: "The Vaults",
    skills: [
      { name: "MongoDB", slug: "mongodb", note: "Document database for flexible data models." },
      {
        name: "PostgreSQL",
        slug: "postgresql",
        note: "Relational database for structured, consistent data.",
        related: ["web-app-database"],
      },
    ],
  },
  {
    id: "tools",
    title: "Tools & Environments",
    loreLabel: "The Workshop",
    skills: [
      { name: "Git", slug: "git", note: "Version control for every project." },
      { name: "Linux", slug: "linux", note: "Comfortable working in Unix-like environments." },
    ],
  },
];
