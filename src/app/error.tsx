"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main"
      className="flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center texture-stone"
    >
      <div className="relative z-10 max-w-md">
        <h1 className="text-4xl gold-text">A Spell Misfired</h1>
        <p className="mt-4 text-[var(--color-ivory)]/80">
          Something went wrong while conjuring this page. You can try again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex items-center justify-center rounded-sm border border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)]/80 px-6 py-3 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.18em] text-[var(--color-parchment)] transition-all hover:shadow-[0_0_18px_rgba(195,164,106,0.35)]"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
