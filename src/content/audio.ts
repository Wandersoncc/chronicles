import type { RegionId } from "./types";

/**
 * Audio identity per region. We do not ship third-party music files
 * (licensing). Instead each region has a procedurally-generated ambient
 * theme defined by these parameters, synthesised in the browser with the
 * Web Audio API. All original, zero licensing risk, zero binary assets.
 */
export interface AmbientTheme {
  id: RegionId | "overworld";
  label: string;
  /** Root note frequency (Hz) for the drone / pad. */
  root: number;
  /** Scale degrees (semitone offsets) the melody draws from. */
  scale: number[];
  /** Tempo for the gentle melodic motif, in notes per minute. */
  pace: number;
  /** Timbre character used by the synth engine. */
  timbre: "harp" | "flute" | "strings" | "piano" | "bells";
  /** Mood hint for the subtle pad chord (major-ish vs minor-ish). */
  color: "warm" | "mysterious" | "serene" | "hopeful" | "industrious";
}

export const ambientThemes: Record<string, AmbientTheme> = {
  overworld: {
    id: "overworld",
    label: "The Realm",
    root: 196.0, // G3
    scale: [0, 2, 4, 7, 9, 12],
    pace: 34,
    timbre: "strings",
    color: "warm",
  },
  origins: {
    id: "origins",
    label: "The Origins",
    root: 261.63, // C4
    scale: [0, 2, 4, 5, 7, 9, 11, 12],
    pace: 36,
    timbre: "harp",
    color: "warm",
  },
  forge: {
    id: "forge",
    label: "The Forge",
    root: 174.61, // F3
    scale: [0, 3, 5, 7, 10, 12],
    pace: 44,
    timbre: "strings",
    color: "industrious",
  },
  archives: {
    id: "archives",
    label: "The Archives",
    root: 220.0, // A3
    scale: [0, 2, 3, 7, 8, 12],
    pace: 28,
    timbre: "piano",
    color: "mysterious",
  },
  academy: {
    id: "academy",
    label: "The Academy",
    root: 293.66, // D4
    scale: [0, 2, 4, 7, 9, 11, 12],
    pace: 30,
    timbre: "bells",
    color: "serene",
  },
  "messengers-hall": {
    id: "messengers-hall",
    label: "The Messenger's Hall",
    root: 329.63, // E4
    scale: [0, 2, 4, 5, 7, 9, 12],
    pace: 38,
    timbre: "flute",
    color: "hopeful",
  },
};
