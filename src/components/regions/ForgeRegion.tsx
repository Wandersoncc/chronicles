"use client";

import { Hammer, Flame } from "lucide-react";
import type { Region } from "@/content/types";
import { skillGroups } from "@/content/skills";
import { RegionShell } from "@/components/scenes/RegionShell";
import { Reveal } from "@/components/ui/Reveal";
import { Particles } from "@/components/atmosphere/Particles";
import { DiscoveryRune } from "@/components/ui/DiscoveryRune";

/**
 * The Forge — skills presented as craft and tools. No invented proficiency
 * levels; each skill is a known tool, with optional notes for context.
 */
export function ForgeRegion({ region }: { region: Region }) {
  return (
    <RegionShell
      region={region}
      intro="A forge of ember and iron, where every tool of the craft is kept keen and ready."
      background={
        <>
          <div className="absolute inset-0 texture-stone" />
          <div
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{
              background:
                "radial-gradient(60% 100% at 50% 120%, rgba(217,138,74,0.35), transparent 70%)",
            }}
          />
          <Particles mode="embers" density="auto" color="217, 138, 74" />
        </>
      }
    >
      <div className="space-y-10">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.id} delay={gi * 0.05}>
            <section
              aria-labelledby={`forge-${group.id}`}
              className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]/40 p-6 sm:p-8"
            >
              <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-[var(--color-border)] pb-3">
                <h2 id={`forge-${group.id}`} className="flex items-center gap-3 text-xl">
                  <Hammer
                    className="h-5 w-5 text-[var(--color-gold-aged)]"
                    aria-hidden
                  />
                  {group.title}
                </h2>
                <span className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.2em] text-[var(--color-ivory)]/50">
                  {group.loreLabel}
                </span>
              </div>
              <ul className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <span
                      className="group inline-flex items-center gap-2 rounded-sm border border-[var(--color-border)] bg-[var(--color-forest-deep)]/60 px-4 py-2 text-sm text-[var(--color-parchment)] transition-all hover:border-[var(--color-gold-aged)] hover:shadow-[0_0_14px_rgba(195,164,106,0.25)]"
                      title={skill.note}
                    >
                      <Flame
                        className="h-3.5 w-3.5 text-[var(--color-gold-aged)] transition-transform group-hover:scale-125"
                        aria-hidden
                      />
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-[var(--color-ivory)]/55">
        These are tools I work with — shown as knowledge and experience, not as
        ranked scores.
      </p>

      <div className="mt-6 flex justify-center">
        <DiscoveryRune discoveryId="forge-ember" label="A lone ember glows among the coals." />
      </div>
    </RegionShell>
  );
}
