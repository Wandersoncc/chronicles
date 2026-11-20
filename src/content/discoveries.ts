import type { Discovery } from "./types";

/**
 * Optional secrets. Finding them is a small reward for exploring —
 * they never hide professional information.
 */
export const discoveries: Discovery[] = [
  {
    id: "rune-knowledge",
    location: "map",
    title: "A Glowing Rune",
    message:
      "\u201cKnowledge is the only treasure that grows when shared.\u201d",
  },
  {
    id: "hidden-book",
    location: "archives",
    title: "A Hidden Volume",
    message:
      "Tucked behind the shelves: a note that the best debugging tool is still a good night's sleep.",
  },
  {
    id: "constellation",
    location: "academy",
    title: "The Coder's Constellation",
    message:
      "Trace the stars and they spell a single word — curiosity.",
  },
  {
    id: "forge-ember",
    location: "forge",
    title: "An Ember's Whisper",
    message:
      "\u201cEvery expert was once a beginner who refused to stop hammering.\u201d",
  },
];
