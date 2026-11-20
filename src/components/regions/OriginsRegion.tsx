"use client";

import { BookOpen, Compass, Feather } from "lucide-react";
import type { Region } from "@/content/types";
import { profile } from "@/content/profile";
import { RegionShell } from "@/components/scenes/RegionShell";
import { Reveal } from "@/components/ui/Reveal";
import { OrnateFrame } from "@/components/ui/Ornament";
import { Particles } from "@/components/atmosphere/Particles";

/**
 * The Origins — a welcoming village. Personal introduction and interests,
 * presented as a page of an illuminated manuscript.
 */
export function OriginsRegion({ region }: { region: Region }) {
  return (
    <RegionShell
      region={region}
      intro="A quiet village of timber and lantern-light, where the first pages of the journey were written."
      background={
        <>
          <div className="absolute inset-0 texture-wood opacity-70" />
          <Particles mode="embers" density="low" color="195, 164, 106" />
        </>
      }
    >
      <Reveal>
        <OrnateFrame className="texture-parchment rounded-md p-8 shadow-2xl sm:p-12">
          <div className="mb-6 flex items-center gap-3 text-[var(--color-wood)]">
            <Feather className="h-5 w-5" aria-hidden />
            <h2 className="text-2xl text-[var(--color-wood)]">Who I Am</h2>
          </div>
          <div className="space-y-5 text-[var(--color-wood)]">
            {profile.story.map((p, i) => (
              <p
                key={i}
                className={i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-[family-name:var(--font-display)] first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-[var(--color-gold-aged)]" : ""}
              >
                {p}
              </p>
            ))}
          </div>
        </OrnateFrame>
      </Reveal>

      <Reveal delay={0.1} className="mt-12">
        <div className="mb-5 flex items-center gap-3">
          <Compass className="h-5 w-5 text-[var(--color-gold-aged)]" aria-hidden />
          <h2 className="text-2xl">Pursuits & Curiosities</h2>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {profile.interests.map((interest) => (
            <li
              key={interest}
              className="flex items-center gap-2 rounded-sm border border-[var(--color-border)] bg-[var(--color-forest-deep)]/50 px-4 py-3 text-sm text-[var(--color-parchment)]"
            >
              <BookOpen
                className="h-4 w-4 shrink-0 text-[var(--color-gold-aged)]"
                aria-hidden
              />
              {interest}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.15} className="mt-12">
        <p className="rounded-sm border-l-2 border-[var(--color-gold-aged)] bg-[var(--color-surface)]/40 px-6 py-4 text-[var(--color-ivory)]/80 italic">
          A student of Computer Science, drawn to building software and the
          ideas that surround it — technology, philosophy, history and
          literature alike.
        </p>
      </Reveal>
    </RegionShell>
  );
}
