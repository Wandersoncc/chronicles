"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Region } from "@/content/types";
import { profile } from "@/content/profile";
import { textures, decorations } from "@/content/assets";
import { RegionChrome } from "@/components/scenes/RegionChrome";
import { Particles } from "@/components/atmosphere/Particles";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * The Origins — a travel-chronicle composition. An asymmetric, editorial layout
 * on aged parchment: an illuminated opening, a marginal note, and the pursuits
 * inscribed as a list — no centred beige card on black.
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
          {/* warm village dawn — emerald + amber */}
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
      {/* Asymmetric editorial grid */}
      <div className="grid gap-8 md:grid-cols-[1.6fr_1fr] md:gap-10">
        {/* Chronicle page on real parchment */}
        <motion.article
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduced ? 0 : 0.7 }}
          className="relative overflow-hidden rounded-[3px] p-7 sm:p-10"
          style={{
            backgroundImage: `url('${textures.paper}')`,
            backgroundSize: "cover",
            color: "#2f2212",
            boxShadow: "0 24px 50px rgba(0,0,0,0.5), inset 0 0 70px rgba(120,90,50,0.25)",
          }}
        >
          {/* ornamental corners */}
          {["top-2 left-2", "top-2 right-2 scale-x-[-1]", "bottom-2 left-2 scale-y-[-1]", "bottom-2 right-2 scale-[-1]"].map(
            (pos) => (
              <span
                key={pos}
                className={`pointer-events-none absolute ${pos} h-10 w-10 opacity-70`}
                style={{
                  backgroundColor: "#8a6a2e",
                  WebkitMaskImage: `url('${decorations.corner}')`,
                  maskImage: `url('${decorations.corner}')`,
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                }}
                aria-hidden
              />
            ),
          )}

          <h2
            className="mb-4 text-3xl"
            style={{ fontFamily: "var(--font-cinzel), serif", color: "#3a2a14" }}
          >
            Who I Am
          </h2>

          <div className="space-y-4" style={{ fontFamily: "var(--font-book), serif", fontSize: "1.12rem", lineHeight: 1.7 }}>
            {profile.story.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-[family-name:var(--font-cinzel-decorative)] first-letter:text-[4rem] first-letter:leading-[0.75] first-letter:text-[#8a6a2e]"
                    : ""
                }
              >
                {p}
              </p>
            ))}
          </div>

          {/* ornamental divider */}
          <span className="relative mx-auto mt-6 block h-5 w-56 opacity-80">
            <Image src={decorations.divider2} alt="" fill className="object-contain" />
          </span>
        </motion.article>

        {/* Margin column: a pinned note + pursuits */}
        <div className="flex flex-col gap-6">
          <motion.aside
            initial={reduced ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: reduced ? 0 : 0.7, delay: 0.1 }}
            className="rounded-[3px] p-5"
            style={{
              backgroundImage: `url('${textures.paper}')`,
              backgroundSize: "cover",
              color: "#3a2a14",
              transform: reduced ? undefined : "rotate(-1.4deg)",
              boxShadow: "0 16px 30px rgba(0,0,0,0.45)",
            }}
          >
            <p
              className="text-sm uppercase tracking-[0.25em]"
              style={{ fontFamily: "var(--font-inscription)", color: "#6b4f22" }}
            >
              A note in the margin
            </p>
            <p className="mt-2 italic" style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>
              &ldquo;A student of Computer Science, drawn to building software and
              the ideas around it — technology, philosophy, history and
              literature alike.&rdquo;
            </p>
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
                  <span className="text-[var(--color-gold-aged)]" aria-hidden>
                    ❧
                  </span>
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
