import type { Project } from "./types";

/**
 * The Archives — each project is a book on the shelf.
 * Links are null until the owner provides real ones. Never fabricate
 * URLs, metrics, or outcomes. `placeholder: true` marks entries whose
 * details still need the owner's real description.
 *
 * `leather` and `coverScene` only affect the painted binding — they give each
 * volume its own identity while keeping the collection coherent.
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
    leather: "forest",
    coverScene: "ship",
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
    objectives: [
      "Expose structured, predictable resources over HTTP.",
    ],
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
    leather: "umber",
    coverScene: "bridge",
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
    objectives: [
      "Persist and manage data reliably across the full stack.",
    ],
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
    leather: "midnight",
    coverScene: "castle",
    placeholder: true,
  },
];
