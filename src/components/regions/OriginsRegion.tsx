"use client";

import { motion } from "framer-motion";
import type { Region } from "@/content/types";
import { profile } from "@/content/profile";
import { RegionChrome } from "@/components/scenes/RegionChrome";
import { Particles } from "@/components/atmosphere/Particles";
import { PageCorners } from "@/components/ui/PageCorners";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * The Origins — an illustrated chronicle page. The surface is a clean, painted
 * fantasy-storybook page (.page-illustrated: pale ivory, soft wash, whisper of
 * grain — no photographic texture), framed by delicate filigree corners.
 */
export function OriginsRegion({ region }: { region: Region }) {
  const reduced = usePrefersReducedMotion();

  return (
    <RegionChrome
      region={region}
      eyebrow="About me · The Origins"
      title="The Origins"
      lede="A quiet village of timber and lantern-light, where the first pages of the journey were written."
      ambient={
        <>
          <div className="absolute inset-0 bg-[#10251c]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 20% 15%, rgba(72,120,86,0.4), transparent 70%), radial-gradient(55% 45% at 85% 85%, rgba(195,140,70,0.28), transparent 72%)",
            }}
          />
          <Particles mode="embers" density="low" color="214, 180, 110" />
        </>
      }
    >
      <div className="grid gap-8 md:grid-cols-[1.6fr_1fr] md:gap-10">
        {/* Illustrated chronicle page */}
        <motion.article
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduced ? 0 : 0.7 }}
          className="page-illustrated relative overflow-hidden rounded-[6px] p-8 sm:p-11"
          style={{ boxShadow: "0 24px 50px rgba(0,0,0,0.5)" }}
        >
          <PageCorners />
          <div className="relative">
            <h2
              className="mb-4 text-3xl"
              style={{ fontFamily: "var(--font-cinzel), serif", color: "#3a2a14" }}
            >
              Who I Am
            </h2>

            <div
              className="space-y-4"
              style={{ fontFamily: "var(--font-book), serif", fontSize: "1.14rem", lineHeight: 1.72, color: "#33260f" }}
            >
              {profile.story.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-[family-name:var(--font-cinzel-decorative)] first-letter:text-[3.8rem] first-letter:leading-[0.75] first-letter:text-[#a9812f]"
                      : ""
                  }
                >
                  {p}
                </p>
              ))}
            </div>

            {/* delicate drawn divider (SVG, not raster) */}
            <div className="mt-7 flex items-center justify-center gap-3 text-[#b08a3e]" aria-hidden>
              <span className="h-px w-16 bg-current opacity-50" />
              <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
                <path d="M13 2 C17 6 21 6 25 7 C21 8 17 8 13 12 C9 8 5 8 1 7 C5 6 9 6 13 2 Z" fill="currentColor" opacity="0.7" />
              </svg>
              <span className="h-px w-16 bg-current opacity-50" />
            </div>
          </div>
        </motion.article>

        {/* Margin column: pinned note + pursuits */}
        <div className="flex flex-col gap-6">
          <motion.aside
            initial={reduced ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: reduced ? 0 : 0.7, delay: 0.1 }}
            className="page-illustrated relative overflow-hidden rounded-[6px] p-6"
            style={{
              transform: reduced ? undefined : "rotate(-1.4deg)",
              boxShadow: "0 16px 30px rgba(0,0,0,0.45)",
            }}
          >
            <PageCorners size={32} inset="6px" />
            <div className="relative">
              <p
                className="text-sm uppercase tracking-[0.25em]"
                style={{ fontFamily: "var(--font-inscription)", color: "#6b4f22" }}
              >
                A note in the margin
              </p>
              <p className="mt-2 italic" style={{ fontFamily: "var(--font-serif)", fontSize: "1.12rem", color: "#33260f" }}>
                &ldquo;A student of Computer Science, drawn to building software and
                the ideas around it — technology, philosophy, history and
                literature alike.&rdquo;
              </p>
            </div>
          </motion.aside>

          <motion.div
            initial={reduced ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: reduced ? 0 : 0.7, delay: 0.18 }}
          >
            <p
              className="mb-3 text-xs uppercase tracking-[0.3em] text-[var(--color-gold-aged)]"
              style={{ fontFamily: "var(--font-cinzel), serif" }}
            >
              Pursuits &amp; Curiosities
            </p>
            <ul className="space-y-2.5">
              {profile.interests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-center gap-3 text-[var(--color-ivory)]/90"
                  style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}
                >
                  <span className="text-[var(--color-gold-aged)]" aria-hidden>❧</span>
                  {interest}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </RegionChrome>
  );
}
