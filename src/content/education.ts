import type { TimelineEntry } from "./types";

/**
 * The Academy — formation as a manuscript timeline.
 * Add real dates, disciplines and complementary courses as they are confirmed.
 */
export const timeline: TimelineEntry[] = [
  {
    id: "bsc-cs",
    period: "Present",
    title: "Bachelor's in Computer Science",
    institution: "UNIP — Universidade Paulista",
    description:
      "Undergraduate studies in Computer Science, covering the foundations of software, systems and computation.",
    kind: "degree",
  },
  {
    id: "disciplines",
    period: "Ongoing",
    title: "Core Areas of Study",
    description:
      "Algorithms and data structures, programming paradigms, databases, web development, and the mathematical foundations of computing. (Replace with your actual coursework.)",
    kind: "milestone",
    placeholder: true,
  },
  {
    id: "complementary",
    period: "Ongoing",
    title: "Complementary Learning",
    description:
      "Self-directed study in modern web technologies and software craftsmanship. (Add specific courses or certifications here.)",
    kind: "course",
    placeholder: true,
  },
];
