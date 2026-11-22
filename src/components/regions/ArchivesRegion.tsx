"use client";

import type { Region } from "@/content/types";
import { projects } from "@/content/projects";
import { RegionShell } from "@/components/scenes/RegionShell";
import { Reveal } from "@/components/ui/Reveal";
import { Particles } from "@/components/atmosphere/Particles";
import { MedievalBookshelf } from "@/components/archives/MedievalBookshelf";
import { DiscoveryRune } from "@/components/ui/DiscoveryRune";

/**
 * The Archives — a small interactive medieval library. Each project is a bound
 * volume standing on an ornate shelf; drawing one out opens it as an
 * illuminated manuscript revealing the real project details.
 */
export function ArchivesRegion({ region }: { region: Region }) {
  return (
    <RegionShell
      region={region}
      intro="A vaulted hall of shelves, where each completed work rests as a bound volume waiting to be opened."
      background={
        <>
          <div className="absolute inset-0 texture-wood opacity-60" />
          <Particles mode="motes" density="low" color="138, 127, 176" />
        </>
      }
    >
      <Reveal>
        <p className="mb-8 text-center text-[var(--color-ivory)]/75">
          Draw a volume from the shelf to read its tale. Hover to loosen it,
          click to open, then turn the pages.
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <MedievalBookshelf projects={projects} />
      </Reveal>

      <p className="mt-8 text-center text-sm text-[var(--color-ivory)]/55">
        Project details and links are editable. Items without a public
        repository or demo are marked accordingly — no placeholder links are
        shown as real.
      </p>

      <div className="mt-6 flex justify-center">
        <DiscoveryRune
          discoveryId="hidden-book"
          label="One shelf sits slightly ajar. Look closer."
        />
      </div>
    </RegionShell>
  );
}
