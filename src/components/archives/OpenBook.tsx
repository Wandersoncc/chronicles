"use client";

import { motion } from "framer-motion";
import type { Project } from "@/content/types";
import type { PageData } from "./pages";
import { textures } from "@/content/assets";
import { ManuscriptPages } from "./ManuscriptPages";
import { PageCorners } from "@/components/ui/PageCorners";

/**
 * The open book. Pages follow an illustrated-storybook direction (the clean
 * painted .page-illustrated surface — not a photographic paper texture), with
 * delicate filigree corners. The leather cover slab (raster) frames the pages.
 *
 * The old white centre-fold highlight line is removed; the binding is now only
 * a soft, dark gutter shadow that fades to nothing (no seam, no white line).
 */
export function OpenBook({
  width,
  height,
  pages,
  spread,
  turning,
  project,
  reduced,
}: {
  width: number;
  height: number;
  pages: PageData[];
  spread: number;
  turning: null | "next" | "prev";
  project: Project;
  reduced: boolean;
}) {
  const LEATHER = "140px 94px";

  return (
    <div
      className="relative"
      style={{ width, height, filter: "drop-shadow(0 30px 48px rgba(0,0,0,0.6))" }}
    >
      {/* Leather cover slab — extends a little beyond the pages (hardcover). */}
      <div
        className="absolute rounded-[8px]"
        style={{
          inset: "-2.6% -2.8%",
          backgroundImage: `url('${textures.leather}')`,
          backgroundSize: LEATHER,
          boxShadow: "inset 0 0 40px rgba(0,0,0,0.55), inset 0 2px 2px rgba(255,220,170,0.15)",
        }}
        aria-hidden
      />
      <div
        className="absolute rounded-[6px]"
        style={{ inset: "-1.4% -1.6%", boxShadow: "inset 0 0 0 1px rgba(195,164,106,0.5)" }}
        aria-hidden
      />

      {/* Page block */}
      <div
        className="absolute inset-0 overflow-hidden rounded-[4px]"
        style={{ boxShadow: "0 2px 6px rgba(0,0,0,0.4)" }}
      >
        <div className="absolute inset-0 grid grid-cols-2">
          <Leaf side="left">
            <ManuscriptPages page={pages[spread]} side="left" project={project} />
          </Leaf>
          <Leaf side="right">
            <ManuscriptPages
              page={pages[Math.min(spread + 1, pages.length - 1)]}
              side="right"
              project={project}
            />
          </Leaf>
        </div>

        {/* Central binding — soft dark gutter only; NO white highlight line. */}
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[14%] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(90deg, rgba(60,42,20,0) 0%, rgba(60,42,20,0.28) 42%, rgba(48,32,14,0.4) 50%, rgba(60,42,20,0.28) 58%, rgba(60,42,20,0) 100%)",
          }}
          aria-hidden
        />
      </div>

      {/* Outer page-stack edges (thickness) */}
      <div
        className="pointer-events-none absolute left-[-1.6%] top-[3%] bottom-[3%] w-[1.8%] rounded-l-[2px]"
        style={{ background: "repeating-linear-gradient(0deg,#f3ead3 0 1px,#dccba4 1px 2px)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-1.6%] top-[3%] bottom-[3%] w-[1.8%] rounded-r-[2px]"
        style={{ background: "repeating-linear-gradient(0deg,#f3ead3 0 1px,#dccba4 1px 2px)" }}
        aria-hidden
      />

      {/* Turning leaf — an illustrated page rotating around the binding */}
      {turning && !reduced ? (
        <motion.div
          className="page-illustrated absolute top-[3%] bottom-[3%] z-20 rounded-[2px]"
          style={{
            width: "47%",
            left: turning === "next" ? "50%" : "3%",
            transformStyle: "preserve-3d",
            transformOrigin: turning === "next" ? "left center" : "right center",
            backfaceVisibility: "hidden",
            boxShadow: "0 0 18px rgba(0,0,0,0.3)",
          }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: turning === "next" ? -170 : 170 }}
          transition={{ duration: 0.62, ease: [0.3, 0, 0.3, 1] }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                turning === "next"
                  ? "linear-gradient(90deg, rgba(0,0,0,0.26), transparent 40%)"
                  : "linear-gradient(270deg, rgba(0,0,0,0.26), transparent 40%)",
            }}
            aria-hidden
          />
        </motion.div>
      ) : null}
    </div>
  );
}

/** One leaf: clean illustrated page + gentle gutter curvature, holding text. */
function Leaf({
  side,
  children,
}: {
  side: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <div className="page-illustrated relative h-full w-full overflow-hidden">
      <PageCorners size={34} inset="7px" opacity={0.7} />
      {/* soft curvature shading toward the gutter (no hard seam) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            side === "left"
              ? "linear-gradient(90deg, transparent 74%, rgba(70,48,22,0.22))"
              : "linear-gradient(270deg, transparent 74%, rgba(70,48,22,0.22))",
        }}
        aria-hidden
      />
      <div className="relative h-full w-full">{children}</div>
    </div>
  );
}
