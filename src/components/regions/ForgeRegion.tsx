"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import type { Region, Skill } from "@/content/types";
import { skillGroups } from "@/content/skills";
import { projects } from "@/content/projects";
import { textures } from "@/content/assets";
import { TechGlyph } from "@/components/forge/TechGlyph";
import { RegionChrome } from "@/components/scenes/RegionChrome";
import { Particles } from "@/components/atmosphere/Particles";
import { DiscoveryRune } from "@/components/ui/DiscoveryRune";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * The Forge — skills presented as an armoury of forged medallions, not dashboard
 * cards. Each technology is a hammered-metal artefact; selecting one opens a
 * panel with how it's used and the projects it forged. No proficiency numbers.
 */
export function ForgeRegion({ region }: { region: Region }) {
  const { sfx } = useAudio();
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState<Skill | null>(null);

  return (
    <RegionChrome
      region={region}
      eyebrow="Skills · The Forge"
      ambient={
        <>
          {/* forge heat + ember glow */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 55% at 50% 100%, rgba(217,138,74,0.32), transparent 72%), radial-gradient(40% 40% at 50% 95%, rgba(255,120,40,0.28), transparent 70%)",
            }}
          />
          <Particles mode="embers" density="auto" color="230, 150, 70" />
        </>
      }
      title="The Forge"
      lede="Here the craft is kept keen. Each artefact is a tool I work with — drawn from the fire, not ranked by number. Take one in hand to learn its tale."
    >
      <div className="space-y-12">
        {skillGroups.map((group, gi) => (
          <section key={group.id} aria-labelledby={`forge-${group.id}`}>
            <div className="mb-5 flex items-baseline gap-4">
              <h2
                id={`forge-${group.id}`}
                className="text-2xl text-[var(--color-parchment)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {group.title}
              </h2>
              <span
                className="text-xs uppercase tracking-[0.3em] text-[var(--color-gold-aged)]/70"
                style={{ fontFamily: "var(--font-inscription)" }}
              >
                {group.loreLabel}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-[var(--color-gold-aged)]/40 to-transparent" />
            </div>

            <ul className="flex flex-wrap gap-x-8 gap-y-7">
              {group.skills.map((skill, i) => (
                <li key={skill.name}>
                  <motion.button
                    type="button"
                    onClick={() => {
                      sfx("select");
                      setActive(skill);
                    }}
                    onMouseEnter={() => sfx("hover")}
                    className="group flex w-24 flex-col items-center gap-2 focus-visible:outline-none"
                    initial={reduced ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: reduced ? 0 : (gi * 4 + i) * 0.04 }}
                    aria-label={`${skill.name} — details`}
                  >
                    <Medallion slug={skill.slug} />
                    <span
                      className="text-center text-sm text-[var(--color-ivory)]/85 transition-colors group-hover:text-[var(--color-parchment)]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {skill.name}
                    </span>
                  </motion.button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <DiscoveryRune discoveryId="forge-ember" label="A lone ember glows among the coals." />
      </div>

      {/* Artefact detail panel */}
      <AnimatePresence>
        {active ? (
          <SkillPanel skill={active} onClose={() => setActive(null)} />
        ) : null}
      </AnimatePresence>
    </RegionChrome>
  );

  function Medallion({ slug }: { slug: string }) {
    return (
      <span
        className="relative flex h-20 w-20 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105"
        style={{
          backgroundImage: `url('${textures.gold}')`,
          backgroundSize: "cover",
          boxShadow:
            "inset 0 2px 6px rgba(255,240,200,0.5), inset 0 -4px 10px rgba(60,40,12,0.6), 0 6px 14px rgba(0,0,0,0.5)",
        }}
      >
        {/* rim */}
        <span className="absolute inset-0 rounded-full ring-2 ring-[rgba(90,60,20,0.55)]" aria-hidden />
        <span className="absolute inset-[6px] rounded-full ring-1 ring-[rgba(255,240,200,0.3)]" aria-hidden />
        {/* ember glow on hover */}
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ boxShadow: "0 0 20px 3px rgba(217,138,74,0.55)" }}
          aria-hidden
        />
        <span className="relative drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">
          <TechGlyph slug={slug} className="h-9 w-9" />
        </span>
      </span>
    );
  }
}

function SkillPanel({ skill, onClose }: { skill: Skill; onClose: () => void }) {
  const reduced = usePrefersReducedMotion();
  const related = projects.filter((p) => skill.related?.includes(p.id) && !p.unwritten);

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex items-center justify-center p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-0 bg-[var(--color-soft-black)]/75 backdrop-blur-sm" aria-hidden />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${skill.name} details`}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-lg"
        style={{
          backgroundImage: `url('${textures.leather}')`,
          backgroundSize: "cover",
          boxShadow: "0 30px 60px rgba(0,0,0,0.6), inset 0 0 60px rgba(0,0,0,0.5)",
        }}
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 240, damping: 22 }}
      >
        <div className="relative p-7" style={{ background: "rgba(20,24,18,0.55)" }}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-gold-aged)]/60 text-[var(--color-parchment)] hover:bg-[var(--color-gold-aged)]/15"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>

          <div className="flex items-center gap-4">
            <span
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundImage: `url('${textures.gold}')`, backgroundSize: "cover", boxShadow: "inset 0 -3px 8px rgba(60,40,12,0.6)" }}
            >
              <TechGlyph slug={skill.slug} className="h-8 w-8" />
            </span>
            <div>
              <h3 className="text-2xl text-[var(--color-parchment)]" style={{ fontFamily: "var(--font-display)" }}>
                {skill.name}
              </h3>
              <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-gold-aged)]/80">
                Artefact of the craft
              </p>
            </div>
          </div>

          {skill.note ? (
            <p className="mt-5 text-[var(--color-ivory)]/90" style={{ fontFamily: "var(--font-serif)", fontSize: "1.05rem" }}>
              {skill.note}
            </p>
          ) : null}

          {related.length > 0 ? (
            <div className="mt-6">
              <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[var(--color-gold-aged)]/80">
                Forged into
              </p>
              <ul className="space-y-2">
                {related.map((p) => (
                  <li key={p.id}>
                    <Link
                      href="/realm/archives"
                      className="flex items-center justify-between rounded-sm border border-[var(--color-border)] bg-[var(--color-soft-black)]/40 px-4 py-2 text-[var(--color-parchment)] transition-colors hover:border-[var(--color-gold-aged)]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {p.title}
                      <ArrowUpRight className="h-4 w-4 text-[var(--color-gold-aged)]" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </motion.div>
    </motion.div>
  );
}
