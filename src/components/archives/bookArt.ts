import type { Project } from "@/content/types";

/** Leather tone palette for book bindings. */
export const leatherTones: Record<
  NonNullable<Project["leather"]>,
  { base: string; dark: string; light: string; edge: string }
> = {
  oxblood: { base: "#5e2b26", dark: "#3a1713", light: "#7c3a33", edge: "#2b100d" },
  forest: { base: "#2f4a35", dark: "#1b2e20", light: "#3f6149", edge: "#13211a" },
  midnight: { base: "#2b3550", dark: "#171d30", light: "#3a476b", edge: "#111627" },
  tan: { base: "#9c7746", dark: "#6e5531", light: "#b89463", edge: "#4e3c22" },
  umber: { base: "#5a432c", dark: "#382a1b", light: "#75593b", edge: "#271d12" },
};

export function leatherOf(p: Project) {
  const tone = p.leather ?? "umber";
  return leatherTones[tone];
}
