"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import type { Region, Skill } from "@/content/types";
import { skillGroups } from "@/content/skills";
import { projects } from "@/content/projects";
import { forgeClusters, forgeEdges } from "@/content/forgeLayout";
import { TechGlyph } from "@/components/forge/TechGlyph";
import { RegionChrome } from "@/components/scenes/RegionChrome";
import { Particles } from "@/components/atmosphere/Particles";
import { DiscoveryRune } from "@/components/ui/DiscoveryRune";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * The Forge — skills as an interactive knowledge constellation. Each technology
 * is its own brand symbol (no coin/plaque/card behind it), finished with a
 * subtle metallic sheen and lit on hover. Ornamental lines connect related
 * tools; selecting one opens a contextual panel with how it's used and the
 * projects it forged. No proficiency levels.
 */
export function ForgeRegion({ region }: { region: Region }) {
  const { sfx } = useAudio();
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState<Skill | null>(null);
  const [hover, setHover] = useState<string | null>(null);

  // name → skill, and name → {x,y}
  const skillByName = useMemo(() => {
    const m = new Map<string, Skill>();
    skillGroups.forEach((g) => g.skills.forEach((s) => m.set(s.name, s)));
    return m;
  }, []);
  const posByName = useMemo(() => {
    const m = new Map<string, { x: number; y: number }>();
    forgeClusters.forEach((c) => c.nodes.forEach((n) => m.set(n.name, { x: n.x, y: n.y })));
    return m;
  }, []);

  const isLinked = (name: string) =>
    !!hover &&
    (hover === name ||
      forgeEdges.some(([a, b]) => (a === hover && b === name) || (b === hover && a === name)));

  return (
    <RegionChrome
      region={region}
      eyebrow="Skills · The Forge"
      title="The Forge"
      lede="A constellation of the craft. Each star is a tool I work with — drawn from the fire, not ranked by number. Trace the lines, then take one in hand to learn its tale."
      ambient={
        <>
          <div className="absolute inset-0 bg-[#160f0c]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 55% at 50% 100%, rgba(217,120,60,0.3), transparent 70%), radial-gradient(45% 40% at 50% 96%, rgba(255,110,40,0.26), transparent 70%)",
            }}
          />
          <Particles mode="embers" density="auto" color="235, 150, 70" />
        </>
      }
    >
      {/* The constellation canvas */}
      <div
        className="relative mx-auto w-full"
        style={{ maxWidth: 920, aspectRatio: "16 / 11" }}
        role="group"
        aria-label="Interactive constellation of technologies"
      >
        {/* ornamental connecting lines */}
        <svg
          viewBox="0 0 100 68.75"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden
        >
          {forgeEdges.map(([a, b], i) => {
            const pa = posByName.get(a);
            const pb = posByName.get(b);
            if (!pa || !pb) return null;
            const lit = hover && (a === hover || b === hover);
            const y = 0.6875; // vertical scale (68.75/100)
            return (
              <line
                key={i}
                x1={pa.x}
                y1={pa.y * y}
                x2={pb.x}
                y2={pb.y * y}
                stroke={lit ? region.mood : "var(--color-gold-aged)"}
                strokeWidth={lit ? 0.4 : 0.18}
                strokeOpacity={lit ? 0.9 : 0.3}
                strokeDasharray="0.6 1.2"
                style={{ transition: "stroke-opacity 0.3s, stroke-width 0.3s" }}
              />
            );
          })}
        </svg>

        {/* cluster labels */}
        {forgeClusters.map((c) => (
          <span
            key={c.groupId}
            className="pointer-events-none absolute -translate-x-1/2 text-[clamp(9px,1.1vw,12px)] uppercase tracking-[0.3em]"
            style={{
              left: `${c.lx}%`,
              top: `${c.ly}%`,
              color: "var(--color-gold-aged)",
              opacity: 0.7,
              fontFamily: "var(--font-inscription)",
              textShadow: "0 1px 4px rgba(0,0,0,0.7)",
            }}
          >
            {c.label}
          </span>
        ))}

        {/* technology stars */}
        {[...posByName.entries()].map(([name, p]) => {
          const skill = skillByName.get(name);
          if (!skill) return null;
          const linked = isLinked(name);
          const dim = hover && !linked;
          return (
            <motion.button
              key={name}
              type="button"
              className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 focus-visible:outline-none"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              onClick={() => {
                sfx("select");
                setActive(skill);
              }}
              onMouseEnter={() => {
                setHover(name);
                sfx("hover");
              }}
              onMouseLeave={() => setHover((h) => (h === name ? null : h))}
              onFocus={() => setHover(name)}
              onBlur={() => setHover((h) => (h === name ? null : h))}
              animate={{ opacity: dim ? 0.4 : 1, scale: linked && hover === name ? 1.12 : 1 }}
              transition={{ duration: reduced ? 0 : 0.25 }}
              aria-label={`${skill.name} — details`}
            >
              {/* the bare brand symbol — no box/plaque/coin behind it */}
              <TechGlyph slug={skill.slug} lit={!!linked} className="h-[clamp(34px,4.6vw,52px)] w-[clamp(34px,4.6vw,52px)]" />

              {/* marginalia flourish — an illuminated vine that unfurls on hover */}
              <span
                className="transition-opacity duration-300"
                style={{ opacity: linked ? 1 : 0.0, color: "var(--color-gold-aged)" }}
                aria-hidden
              >
                <svg width="46" height="8" viewBox="0 0 46 8" fill="none">
                  <path
                    d="M1 4 H16 M30 4 H45 M16 4 C18 1 20 1 23 4 C26 7 28 7 30 4"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                  />
                  <circle cx="23" cy="4" r="1" fill="currentColor" />
                </svg>
              </span>

              <span
                className="text-[clamp(9px,1.2vw,13px)] transition-colors"
                style={{
                  fontFamily: "var(--font-inscription)",
                  color: linked ? "var(--color-parchment)" : "rgba(244,235,215,0.8)",
                  textShadow: "0 1px 4px rgba(0,0,0,0.85)",
                }}
              >
                {skill.name}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-10 flex justify-center">
        <DiscoveryRune discoveryId="forge-ember" label="A lone ember glows among the coals." />
      </div>

      <AnimatePresence>
        {active ? <SkillPanel skill={active} onClose={() => setActive(null)} /> : null}
      </AnimatePresence>
    </RegionChrome>
  );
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
      <div className="absolute inset-0 bg-[var(--color-soft-black)]/78 backdrop-blur-sm" aria-hidden />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${skill.name} details`}
        className="relative z-10 w-full max-w-md rounded-lg border border-[var(--color-gold-aged)]/40 bg-[var(--color-surface)]/95 p-7"
        style={{ boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 240, damping: 22 }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-gold-aged)]/60 text-[var(--color-parchment)] hover:bg-[var(--color-gold-aged)]/15"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>

        <div className="flex items-center gap-4">
          {/* bare glyph — no support behind it */}
          <TechGlyph slug={skill.slug} lit className="h-12 w-12" />
          <div>
            <h3 className="text-2xl text-[var(--color-parchment)]" style={{ fontFamily: "var(--font-display)" }}>
              {skill.name}
            </h3>
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-gold-aged)]/80">
              Star of the craft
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
      </motion.div>
    </motion.div>
  );
}
