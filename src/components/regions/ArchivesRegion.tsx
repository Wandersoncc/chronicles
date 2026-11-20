"use client";

import { useState } from "react";
import type { Region, Project } from "@/content/types";
import { projects } from "@/content/projects";
import { RegionShell } from "@/components/scenes/RegionShell";
import { Reveal } from "@/components/ui/Reveal";
import { Particles } from "@/components/atmosphere/Particles";
import { BookSpine } from "@/components/archives/BookSpine";
import { BookDetail } from "@/components/archives/BookDetail";
import { DiscoveryRune } from "@/components/ui/DiscoveryRune";

/**
 * The Archives — a hall of knowledge. Each project is a book on the shelf;
 * selecting one pulls it out and opens it to reveal the project's details.
 */
export function ArchivesRegion({ region }: { region: Region }) {
  const [active, setActive] = useState<Project | null>(null);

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
          Draw a volume from the shelf to read its tale.
        </p>
      </Reveal>

      {/* Bookshelf */}
      <Reveal delay={0.05}>
        <div className="rounded-md texture-wood p-5 shadow-2xl sm:p-8">
          <div className="rounded-sm border border-black/30 bg-[var(--color-soft-black)]/30 p-4">
            <ul className="flex flex-wrap items-end justify-center gap-3 sm:gap-4">
              {projects.map((project) => (
                <li key={project.id}>
                  <BookSpine
                    project={project}
                    onOpen={() => setActive(project)}
                  />
                </li>
              ))}
            </ul>
            {/* Shelf plank */}
            <div
              className="mt-2 h-3 rounded-sm"
              style={{
                background:
                  "linear-gradient(180deg, #5a442f, #3a2c1d)",
                boxShadow: "0 6px 10px rgba(0,0,0,0.5)",
              }}
              aria-hidden
            />
          </div>
        </div>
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

      <BookDetail project={active} onClose={() => setActive(null)} />
    </RegionShell>
  );
}
