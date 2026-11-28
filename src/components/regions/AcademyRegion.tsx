"use client";

import { GraduationCap, ScrollText, Telescope } from "lucide-react";
import type { Region } from "@/content/types";
import { timeline } from "@/content/education";
import { RegionChrome } from "@/components/scenes/RegionChrome";
import { Reveal } from "@/components/ui/Reveal";
import { Particles } from "@/components/atmosphere/Particles";
import { Constellation } from "@/components/academy/Constellation";

const KIND_ICON = {
  degree: GraduationCap,
  course: ScrollText,
  milestone: Telescope,
} as const;

/**
 * The Academy — formation charted like the heavens. An observatory night with a
 * manuscript timeline and an interactive constellation.
 */
export function AcademyRegion({ region }: { region: Region }) {
  return (
    <RegionChrome
      region={region}
      eyebrow="Education · The Academy"
      title="The Academy"
      lede="An observatory of old stone, where study is charted like the movement of the stars."
      ambient={
        <>
          {/* deep celestial night — sky-blue to indigo with a star field */}
          <div className="absolute inset-0 bg-[#0b1826]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 55% at 75% 12%, rgba(90,160,200,0.3), transparent 70%), radial-gradient(50% 50% at 15% 85%, rgba(40,70,120,0.4), transparent 72%)",
            }}
          />
          <Particles mode="motes" density="auto" color="150, 195, 225" />
        </>
      }
    >
      <Reveal>
        <div className="relative mx-auto max-w-2xl">
          {/* vertical manuscript rule */}
          <div
            className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[var(--color-gold-aged)]/50 to-transparent sm:left-6"
            aria-hidden
          />
          <ol className="space-y-8">
            {timeline.map((entry, i) => {
              const Icon = KIND_ICON[entry.kind];
              return (
                <Reveal as="li" key={entry.id} delay={i * 0.08}>
                  <article className="relative pl-12 sm:pl-16">
                    <span
                      className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)] sm:left-2"
                      aria-hidden
                    >
                      <Icon className="h-4 w-4 text-[var(--color-gold-aged)]" />
                    </span>
                    <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-gold-aged)]" style={{ fontFamily: "var(--font-cinzel), serif" }}>
                      {entry.period}
                    </p>
                    <h2 className="mt-1 text-xl text-[var(--color-parchment)]" style={{ fontFamily: "var(--font-cinzel), serif" }}>
                      {entry.title}
                    </h2>
                    {entry.institution ? (
                      <p className="text-sm text-[var(--color-ivory)]/70">
                        {entry.institution}
                      </p>
                    ) : null}
                    <p className="mt-2 text-[var(--color-ivory)]/85">
                      {entry.description}
                    </p>
                    {entry.placeholder ? (
                      <p className="mt-2 inline-block rounded border border-[var(--color-border)] px-2 py-0.5 text-xs text-[var(--color-ivory)]/50">
                        Placeholder — replace with your actual details.
                      </p>
                    ) : null}
                  </article>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-16">
        <Constellation />
      </Reveal>
    </RegionChrome>
  );
}
