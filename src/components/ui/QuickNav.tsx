"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, X, Map as MapIcon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { regions } from "@/content/regions";
import { useAudio } from "@/lib/audio/AudioProvider";

/**
 * Discreet, always-available conventional navigation. Keyboard accessible,
 * so any section is reachable without completing the map exploration.
 */
export function QuickNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { sfx } = useAudio();

  // Close on route change and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav aria-label="Primary" className="fixed left-4 top-4 z-[90]">
      <button
        type="button"
        onClick={() => {
          sfx("select");
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-controls="quicknav-menu"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)]/90 text-[var(--color-parchment)] backdrop-blur transition-all hover:shadow-[0_0_18px_rgba(195,164,106,0.4)]"
      >
        {open ? <X className="h-5 w-5" aria-hidden /> : <Compass className="h-5 w-5" aria-hidden />}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            id="quicknav-menu"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            className="mt-3 w-64 space-y-1 rounded-md border border-[var(--color-border)] bg-[var(--color-soft-black)]/95 p-2 backdrop-blur"
          >
            <li>
              <Link
                href="/"
                onMouseEnter={() => sfx("hover")}
                className={`flex items-center gap-3 rounded px-3 py-2 text-sm transition-colors hover:bg-[var(--color-moss)]/40 ${
                  pathname === "/" ? "text-[var(--color-gold-aged)]" : "text-[var(--color-parchment)]"
                }`}
              >
                <MapIcon className="h-4 w-4" aria-hidden />
                <span className="font-[family-name:var(--font-display)] tracking-wide">
                  The Realm (Map)
                </span>
              </Link>
            </li>
            {regions.map((r) => {
              const active = pathname === `/realm/${r.slug}`;
              return (
                <li key={r.id}>
                  <Link
                    href={`/realm/${r.slug}`}
                    onMouseEnter={() => sfx("hover")}
                    className={`flex flex-col rounded px-3 py-2 transition-colors hover:bg-[var(--color-moss)]/40 ${
                      active ? "bg-[var(--color-moss)]/30" : ""
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    <span
                      className={`font-[family-name:var(--font-display)] text-sm tracking-wide ${
                        active ? "text-[var(--color-gold-aged)]" : "text-[var(--color-parchment)]"
                      }`}
                    >
                      {r.title}
                    </span>
                    <span className="text-xs text-[var(--color-ivory)]/60">
                      {r.plainName}
                    </span>
                  </Link>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </nav>
  );
}
