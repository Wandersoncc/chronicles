"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { Region } from "@/content/types";
import { regionScenes } from "@/content/assets";
import Image from "next/image";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * A light, flexible region frame — NOT the old half-screen centred header.
 * It provides: a per-region ambient background layer (supplied by the page),
 * an optional cinematic scene image when available, a compact return-to-map
 * control, and a side-aligned title band that sits over the composition so the
 * real content begins immediately. Each region passes its own `ambient` and
 * `children`, giving every page a distinct environment.
 */
export function RegionChrome({
  region,
  eyebrow,
  title,
  lede,
  ambient,
  children,
  /** Tailwind background class for the page body (region colour identity). */
  bodyClass = "",
}: {
  region: Region;
  eyebrow: string;
  title: string;
  lede?: string;
  ambient?: React.ReactNode;
  children: React.ReactNode;
  bodyClass?: string;
}) {
  const { setRegionTheme, sfx } = useAudio();
  const reduced = usePrefersReducedMotion();
  const scene = regionScenes[region.id];

  useEffect(() => {
    setRegionTheme(region.id);
  }, [region.id, setRegionTheme]);

  return (
    <main id="main" className={`relative min-h-[100dvh] overflow-hidden ${bodyClass}`}>
      {/* Region ambient background (fills the whole page, behind content) */}
      <div className="fixed inset-0 -z-10" aria-hidden>
        {scene?.ready ? (
          <Image src={scene.src} alt="" fill priority sizes="100vw" className="object-cover" />
        ) : null}
        {ambient}
      </div>

      {/* Return to the map */}
      <div className="fixed left-4 top-4 z-[80]">
        <Link
          href="/"
          onMouseEnter={() => sfx("hover")}
          onClick={() => sfx("page")}
          className="flex items-center gap-2 rounded-full border border-[var(--color-gold-aged)]/70 bg-[var(--color-soft-black)]/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--color-parchment)] backdrop-blur transition-all hover:border-[var(--color-gold-aged)] hover:shadow-[0_0_16px_rgba(195,164,106,0.35)]"
          style={{ fontFamily: "var(--font-cinzel), serif" }}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          The Realm
        </Link>
      </div>

      {/* Content column — title is part of the composition, not a hero block */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-28 pt-24 sm:pt-28">
        <motion.header
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <p
            className="text-xs uppercase tracking-[0.4em]"
            style={{ color: region.mood, fontFamily: "var(--font-cinzel), serif", textShadow: "0 1px 6px rgba(0,0,0,0.6)" }}
          >
            {eyebrow}
          </p>
          <h1
            className="mt-2 text-[clamp(2.4rem,6vw,4rem)] leading-[1.05] text-[var(--color-parchment)]"
            style={{ fontFamily: "var(--font-cinzel), serif", fontWeight: 600, textShadow: "0 2px 18px rgba(0,0,0,0.55)" }}
          >
            {title}
          </h1>
          {lede ? (
            <p
              className="mt-4 max-w-2xl text-lg text-[var(--color-ivory)]/85"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {lede}
            </p>
          ) : null}
        </motion.header>

        {children}
      </div>
    </main>
  );
}
