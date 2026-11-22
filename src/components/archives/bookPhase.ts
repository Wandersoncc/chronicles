/**
 * Lifecycle of an interactive book. A single element travels through these
 * phases without ever being swapped out, so the volume reads as one physical
 * object from shelf to reading and back.
 *
 *   rest ──hover──▶ hover
 *   rest/hover ──click──▶ pulling ─▶ centering ─▶ opening ─▶ reading
 *   reading ──close──▶ closing ─▶ returning ─▶ rest
 */
export type BookPhase =
  | "rest"
  | "hover"
  | "pulling"
  | "centering"
  | "opening"
  | "reading"
  | "closing"
  | "returning";

/** Phases where the book occupies the centre stage (above the shelf). */
export function isStaged(p: BookPhase): boolean {
  return (
    p === "pulling" ||
    p === "centering" ||
    p === "opening" ||
    p === "reading" ||
    p === "closing" ||
    p === "returning"
  );
}

/** Phases where the book is open (both pages visible). */
export function isOpen(p: BookPhase): boolean {
  return p === "opening" || p === "reading" || p === "closing";
}
