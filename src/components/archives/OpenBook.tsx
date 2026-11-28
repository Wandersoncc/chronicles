"use client";

import { motion } from "framer-motion";
import type { Project } from "@/content/types";
import type { PageData } from "./pages";
import { textures } from "@/content/assets";
import { ManuscriptPages } from "./ManuscriptPages";

/**
 * The open book, reconstructed in sharp layers instead of a single upscaled
 * image. The low-res livro-aberto.png (502×278) looked blurry when shown large;
 * here the leather cover and the two pages use the real textures *tiled at
 * their native pixel size* (background-repeat, never stretched), so detail
 * stays crisp at any display size. Shadows, the central binding gutter, page
 * curvature and the page-stack thickness are CSS layers on top.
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
  // Leather tiles at native size; pages use the large sharpened paper filled
  // (cover) so there is no visible repeat and no upscaling blur.
  const LEATHER = "140px 94px";

  return (
    <div
      className="relative"
      style={{ width, height, filter: "drop-shadow(0 30px 48px rgba(0,0,0,0.6))" }}
    >
      {/* Leather cover slab — extends a little beyond the pages (hardcover). */}
      <div
        className="absolute rounded-[6px]"
        style={{
          inset: "-2.2% -2.4%",
          backgroundImage: `url('${textures.leather}')`,
          backgroundSize: LEATHER,
          boxShadow:
            "inset 0 0 40px rgba(0,0,0,0.55), inset 0 2px 2px rgba(255,220,170,0.15)",
        }}
        aria-hidden
      />
      {/* gilt line around the cover edge */}
      <div
        className="absolute rounded-[5px] ring-1"
        style={{ inset: "-1.2% -1.4%", boxShadow: "inset 0 0 0 1px rgba(195,164,106,0.5)" }}
        aria-hidden
      />

      {/* Page block with visible stacked thickness on the outer edges. */}
      <div
        className="absolute inset-0 overflow-hidden rounded-[3px]"
        style={{
          background: "#e9dcbd",
          boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
        }}
      >
        {/* two pages, each a crisp paper surface (different crop per side) */}
        <div className="absolute inset-0 grid grid-cols-2">
          <PaperPage side="left">
            <ManuscriptPages page={pages[spread]} side="left" project={project} />
          </PaperPage>
          <PaperPage side="right">
            <ManuscriptPages
              page={pages[Math.min(spread + 1, pages.length - 1)]}
              side="right"
              project={project}
            />
          </PaperPage>
        </div>

        {/* Central binding gutter: deep crease shadow + thin fold highlight. */}
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[12%] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(90deg, rgba(40,26,10,0) 0%, rgba(40,26,10,0.5) 44%, rgba(26,16,6,0.66) 50%, rgba(40,26,10,0.5) 56%, rgba(40,26,10,0) 100%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2"
          style={{ background: "rgba(255,246,222,0.22)" }}
          aria-hidden
        />
      </div>

      {/* Outer page-stack edges (thickness) */}
      <div
        className="pointer-events-none absolute left-[-1.4%] top-[3%] bottom-[3%] w-[1.6%] rounded-l-[2px]"
        style={{ background: "repeating-linear-gradient(0deg,#efe3c4 0 1px,#cdbb92 1px 2px)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-1.4%] top-[3%] bottom-[3%] w-[1.6%] rounded-r-[2px]"
        style={{ background: "repeating-linear-gradient(0deg,#efe3c4 0 1px,#cdbb92 1px 2px)" }}
        aria-hidden
      />

      {/* Turning leaf — a real tiled-paper page rotating around the binding */}
      {turning && !reduced ? (
        <motion.div
          className="absolute top-[3%] bottom-[3%] z-20"
          style={{
            width: "47%",
            left: turning === "next" ? "50%" : "3%",
            transformStyle: "preserve-3d",
            transformOrigin: turning === "next" ? "left center" : "right center",
            backfaceVisibility: "hidden",
          }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: turning === "next" ? -170 : 170 }}
          transition={{ duration: 0.62, ease: [0.3, 0, 0.3, 1] }}
        >
          <div
            className="h-full w-full rounded-[2px]"
            style={{
              backgroundImage: `url('${textures.paperLarge}')`,
              backgroundSize: "cover",
              backgroundPosition: turning === "next" ? "right center" : "left center",
              boxShadow: "0 0 18px rgba(0,0,0,0.3)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                turning === "next"
                  ? "linear-gradient(90deg, rgba(0,0,0,0.3), transparent 40%)"
                  : "linear-gradient(270deg, rgba(0,0,0,0.3), transparent 40%)",
            }}
            aria-hidden
          />
        </motion.div>
      ) : null}
    </div>
  );
}

/** One page: crisp paper fill (cover) + curvature/edge shading, holding text. */
function PaperPage({
  side,
  children,
}: {
  side: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* sharp high-res paper, different crop per side so pages aren't identical */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('${textures.paperLarge}')`,
          backgroundSize: "cover",
          backgroundPosition: side === "left" ? "left top" : "right bottom",
        }}
        aria-hidden
      />
      {/* warm tone unify + edge darkening (not a blur — a light vignette) */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow: "inset 0 0 30px rgba(120,86,40,0.32), inset 0 0 70px rgba(120,86,40,0.14)",
          background:
            side === "left"
              ? "linear-gradient(90deg, rgba(60,40,18,0.14), transparent 22%)"
              : "linear-gradient(270deg, rgba(60,40,18,0.14), transparent 22%)",
        }}
        aria-hidden
      />
      {/* curvature sheen toward the gutter */}
      <div
        className="absolute inset-0"
        style={{
          background:
            side === "left"
              ? "linear-gradient(90deg, transparent 70%, rgba(40,26,10,0.3))"
              : "linear-gradient(270deg, transparent 70%, rgba(40,26,10,0.3))",
        }}
        aria-hidden
      />
      <div className="relative h-full w-full">{children}</div>
    </div>
  );
}
