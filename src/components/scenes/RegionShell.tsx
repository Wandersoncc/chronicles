"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { Region } from "@/content/types";
import { regionScenes } from "@/content/assets";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";
import { Divider } from "@/components/ui/Ornament";

/**
 * Consistent frame for every region page: a cinematic header, a visible
 * "return to map" control, and a per-region ambient audio theme. The entrance
 * fades in (respecting reduced-motion). Children supply the region's content.
 */
export function RegionShell({
  region,
  intro,
  background,
  children,
}: {
  region: Region;
  /** Short diegetic lead paragraph under the title. */
  intro: string;
  /** Background texture class or node for the hero band. */
  background?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { setRegionTheme, sfx } = useAudio();
  const reduced = usePrefersReducedMotion();
  const scene = regionScenes[region.id];
  const hasScene = scene?.ready;

  useEffect(() => {
    setRegionTheme(region.id);
  }, [region.id, setRegionTheme]);

  return (
    <main id="main" className="relative min-h-[100dvh] bg-[var(--color-soft-black)]">
      {/* Return to map */}
      <div className="fixed left-1/2 top-4 z-[80] -translate-x-1/2">
        <Link
          href="/"
          onMouseEnter={() => sfx("hover")}
          onClick={() => sfx("page")}
          className="flex items-center gap-2 rounded-full border border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)]/90 px-5 py-2 text-xs uppercase tracking-[0.2em] text-[var(--color-parchment)] backdrop-blur transition-all hover:shadow-[0_0_16px_rgba(195,164,106,0.4)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Return to the Map
        </Link>
      </div>

      {/* Hero band — cinematic scene image when provided, else textured fallback */}
      <header className="relative flex min-h-[56vh] items-center justify-center overflow-hidden px-6 pt-24 pb-14 text-center">
        <div className="absolute inset-0" aria-hidden>
          {hasScene ? (
            <>
              <div
                className="absolute inset-0"
                style={
                  reduced
                    ? undefined
                    : { transform: "scale(1.08)", transition: "transform 0.6s var(--ease-cinematic)" }
                }
              >
                <Image
                  src={scene.src}
                  alt=""
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
              {/* fade the scene into the page below so there's no hard edge */}
              <div
                className="absolute inset-x-0 bottom-0 h-2/5"
                style={{
                  background:
                    "linear-gradient(180deg, transparent, var(--color-soft-black) 92%)",
                }}
              />
            </>
          ) : (
            background
          )}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(90% 70% at 50% 30%, ${region.mood}22, transparent 65%)`,
            }}
          />
          <div className={`absolute inset-0 ${hasScene ? "bg-[var(--color-soft-black)]/20" : "bg-[var(--color-soft-black)]/35"}`} />
          <div className="grain absolute inset-0" />
        </div>

        <motion.div
          className="relative z-10 max-w-2xl"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.4em]"
            style={{ color: region.mood, textShadow: "0 1px 6px rgba(0,0,0,0.6)" }}
          >
            {region.plainName}
          </p>
          <h1
            className="mt-4 text-5xl gold-text sm:text-6xl"
            style={{ fontFamily: "var(--font-decorative)", fontWeight: 700, textShadow: "0 2px 16px rgba(0,0,0,0.5)" }}
          >
            {region.title}
          </h1>
          <div className="mx-auto my-6 w-40">
            <Divider />
          </div>
          <p className="mx-auto max-w-xl text-lg italic text-[var(--color-ivory)]/85">
            {intro}
          </p>
        </motion.div>
      </header>

      <div className="relative z-10 mx-auto max-w-4xl px-6 pb-28">{children}</div>
    </main>
  );
}
