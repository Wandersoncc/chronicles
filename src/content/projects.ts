import type { Project } from "./types";

/**
 * The Archives — each project is one of the eight physical books on the shelf
 * (bound by `bookIndex` to an asset in content/assets.ts). Links are null until
 * the owner provides real ones; never fabricate URLs, metrics or outcomes.
 *
 * There are eight books but only a few written projects, so the remaining
 * volumes are marked `unwritten` — real books on the shelf whose chapters are
 * honestly "yet to be written", never filled with fake content.
 */
export const projects: Project[] = [
  {
    id: "river-plastic-detection",
    title: "River Plastic Detection",
    loreLabel: "The Watcher of Waters",
    summary:
      "A system that detects plastic waste in rivers and waterways through image processing.",
    description: [
      "An image-processing system designed to identify plastic debris floating on rivers and other bodies of water.",
      "The goal is to support environmental monitoring by turning ordinary imagery into actionable detection of pollution.",
    ],
    objectives: [
      "Support environmental monitoring of rivers and waterways.",
      "Turn ordinary imagery into actionable detection of plastic pollution.",
    ],
    features: [
      "Image processing pipeline for detecting floating plastic.",
      "Analysis tolerant of varied water-surface and lighting conditions.",
    ],
    tech: ["Python", "Image Processing"],
    challenges: [
      "Distinguishing plastic from natural debris and reflections on water.",
      "Working with variable lighting and water-surface conditions.",
    ],
    repoUrl: null,
    demoUrl: null,
    spine: "#3f6b52",
    bookIndex: 0,
    placeholder: true,
  },
  {
    id: "rest-api-node-express",
    title: "REST API with Node.js & Express",
    loreLabel: "The Courier's Engine",
    summary: "A RESTful API built with Node.js and Express.",
    description: [
      "A REST API implemented with Node.js and the Express framework, exposing structured endpoints over HTTP.",
    ],
    objectives: ["Expose structured, predictable resources over HTTP."],
    features: [
      "RESTful endpoints following consistent resource conventions.",
      "Request validation and graceful error responses.",
    ],
    tech: ["Node.js", "Express", "JavaScript"],
    challenges: [
      "Designing a clear, consistent resource structure.",
      "Handling validation and error responses gracefully.",
    ],
    repoUrl: null,
    demoUrl: null,
    spine: "#6b5a3f",
    bookIndex: 2,
    placeholder: true,
  },
  {
    id: "web-app-database",
    title: "Web App with Database Integration",
    loreLabel: "The Living Ledger",
    summary: "A web application integrated with a database.",
    description: [
      "A full web application wired to a database, handling persistent data across the stack.",
    ],
    objectives: ["Persist and manage data reliably across the full stack."],
    features: [
      "Client-server data flow with a shared, consistent model.",
      "Clean state management and data fetching.",
    ],
    tech: ["React", "Node.js", "PostgreSQL"],
    challenges: [
      "Keeping the data model consistent between client and server.",
      "Managing state and data fetching cleanly.",
    ],
    repoUrl: null,
    demoUrl: null,
    spine: "#4a4f6b",
    bookIndex: 4,
    placeholder: true,
  },

  // --- Unwritten volumes: real books, honest empty chapters ------------
  ...unwrittenVolume("volume-of-tales", "A Volume of Tales", "The Unwritten", 1),
  ...unwrittenVolume("voyage-log", "The Voyage Log", "Seas Yet Uncharted", 3),
  ...unwrittenVolume("keep-of-ideas", "The Keep of Ideas", "Walls Not Yet Raised", 5),
  ...unwrittenVolume("nightfall-codex", "The Nightfall Codex", "Written Under the Moon", 6),
  ...unwrittenVolume("millwright-notes", "The Millwright's Notes", "Gears Still Turning", 7),
];

/** Build an honest placeholder volume bound to a shelf book. */
function unwrittenVolume(
  id: string,
  title: string,
  loreLabel: string,
  bookIndex: number,
): Project[] {
  return [
    {
      id,
      title,
      loreLabel,
      summary: "A volume whose chapters are yet to be written.",
      description: [
        "This book waits on the shelf for a story still to come. When a new project is finished, its tale will be inscribed on these pages.",
      ],
      tech: [],
      repoUrl: null,
      demoUrl: null,
      spine: "#5a4433",
      bookIndex,
      unwritten: true,
    },
  ];
}
