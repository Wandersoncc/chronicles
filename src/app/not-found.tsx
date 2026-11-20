import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lost in the Mist",
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center texture-stone"
    >
      <div className="grain absolute inset-0" aria-hidden />
      <div className="relative z-10 max-w-md">
        <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.4em] text-[var(--color-gold-aged)]">
          404
        </p>
        <h1 className="mt-4 text-4xl gold-text">Lost in the Mist</h1>
        <p className="mt-4 text-[var(--color-ivory)]/80">
          This path leads nowhere on the map. Let the compass guide you back.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-sm border border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)]/80 px-6 py-3 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.18em] text-[var(--color-parchment)] transition-all hover:shadow-[0_0_18px_rgba(195,164,106,0.35)]"
        >
          Return to the Realm
        </Link>
      </div>
    </main>
  );
}
