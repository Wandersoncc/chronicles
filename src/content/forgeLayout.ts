/**
 * Layout for The Forge "knowledge constellation". Each group is a cluster with
 * a centre, and each skill has a position on a 0–100 canvas. Edges connect
 * related skills. Hand-placed so the arrangement reads as a deliberate
 * star-chart rather than a grid. Coordinates are percentages of the canvas.
 */
export interface ForgeNode {
  /** skill name (must match skills.ts) */
  name: string;
  x: number;
  y: number;
}

export interface ForgeCluster {
  groupId: string;
  label: string;
  /** label anchor */
  lx: number;
  ly: number;
  nodes: ForgeNode[];
}

export const forgeClusters: ForgeCluster[] = [
  {
    groupId: "languages",
    label: "The Tongues",
    lx: 20,
    ly: 10,
    nodes: [
      { name: "JavaScript", x: 14, y: 26 },
      { name: "TypeScript", x: 26, y: 20 },
      { name: "Python", x: 20, y: 40 },
    ],
  },
  {
    groupId: "frontend",
    label: "The Visible Craft",
    lx: 54,
    ly: 8,
    nodes: [
      { name: "HTML", x: 46, y: 22 },
      { name: "CSS", x: 58, y: 16 },
      { name: "React", x: 52, y: 36 },
      { name: "Next.js", x: 64, y: 30 },
    ],
  },
  {
    groupId: "backend",
    label: "The Hidden Mechanisms",
    lx: 80,
    ly: 46,
    nodes: [
      { name: "Node.js", x: 76, y: 56 },
      { name: "Express", x: 86, y: 64 },
    ],
  },
  {
    groupId: "databases",
    label: "The Vaults",
    lx: 50,
    ly: 70,
    nodes: [
      { name: "MongoDB", x: 46, y: 78 },
      { name: "PostgreSQL", x: 58, y: 82 },
    ],
  },
  {
    groupId: "tools",
    label: "The Workshop",
    lx: 16,
    ly: 66,
    nodes: [
      { name: "Git", x: 14, y: 76 },
      { name: "Linux", x: 24, y: 86 },
    ],
  },
];

/** Ornamental links between related technologies (by name). */
export const forgeEdges: [string, string][] = [
  ["JavaScript", "TypeScript"],
  ["JavaScript", "Node.js"],
  ["TypeScript", "React"],
  ["React", "Next.js"],
  ["HTML", "CSS"],
  ["CSS", "React"],
  ["Node.js", "Express"],
  ["Node.js", "PostgreSQL"],
  ["React", "PostgreSQL"],
  ["Python", "JavaScript"],
  ["Git", "Linux"],
  ["Node.js", "MongoDB"],
];
