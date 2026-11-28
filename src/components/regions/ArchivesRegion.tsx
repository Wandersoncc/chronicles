"use client";

import type { Region } from "@/content/types";
import { projects } from "@/content/projects";
import { RegionChrome } from "@/components/scenes/RegionChrome";
import { Particles } from "@/components/atmosphere/Particles";
import { MedievalBookshelf } from "@/components/archives/MedievalBookshelf";
import { DiscoveryRune } from "@/components/ui/DiscoveryRune";

/**
 * The Archives — the interactive medieval library is the centrepiece. Each
 * project is a real bound volume on the shelf; drawing one out opens the real
 * open-book art with its pages. The library fills the main stage.
 */
export function ArchivesRegion({ region }: { region: Region }) {
  return (
    <RegionChrome
      region={region}
      eyebrow="Projects · The Archives"
      title="The Archives"
      lede="A hall of knowledge where each completed work rests as a bound volume. Hover to loosen a book, then take it down to read its tale."
      ambient={
        <>
          {/* deep library — candlelit violet-amber hall with god-rays */}
          <div className="absolute inset-0 bg-[#140f1c]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 70% at 50% 0%, rgba(138,110,170,0.3), transparent 70%), radial-gradient(50% 60% at 50% 100%, rgba(217,160,90,0.22), transparent 72%)",
            }}
          />
          {/* diagonal light shafts */}
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              background:
                "repeating-linear-gradient(68deg, rgba(255,230,170,0.6) 0 2px, transparent 2px 60px)",
              maskImage: "radial-gradient(70% 70% at 50% 0%, #000, transparent 75%)",
            }}
          />
          <Particles mode="motes" density="auto" color="220, 200, 150" />
        </>
      }
    >
      {/* The library, large and central */}
      <MedievalBookshelf projects={projects} />

      <p
        className="mx-auto mt-8 max-w-2xl text-center text-sm text-[var(--color-ivory)]/60"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Project details and links are editable. Volumes without a public
        repository or demo say so honestly — and the unwritten volumes await
        stories still to come.
      </p>

      <div className="mt-6 flex justify-center">
        <DiscoveryRune
          discoveryId="hidden-book"
          label="One shelf sits slightly ajar. Look closer."
        />
      </div>
    </RegionChrome>
  );
}
