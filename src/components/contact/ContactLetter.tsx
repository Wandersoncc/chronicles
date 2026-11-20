"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { GlyphButton } from "@/components/ui/GlyphButton";
import { contactEndpoint } from "@/content/social";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

type Status = "idle" | "sending" | "sealed" | "error";

/**
 * A parchment-letter contact form. On submit it posts to the API and only
 * shows the "sealed and sent" confirmation after the request truly succeeds —
 * the wax-seal animation never fires on a failed send.
 */
export function ContactLetter() {
  const reduced = usePrefersReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      // honeypot
      company: String(data.get("company") ?? ""),
    };

    // Client-side guard; server validates authoritatively.
    if (!payload.name || !payload.email || !payload.message) {
      setError("Please fill in your name, email and message.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError(null);
    try {
      const res = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !body.ok) {
        throw new Error(body.error ?? "The message could not be sent.");
      }
      // Only now — after real success — do we show the seal.
      setStatus("sealed");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <div className="relative mx-auto max-w-xl">
      <div className="texture-parchment rounded-md p-6 shadow-2xl sm:p-9">
        <AnimatePresence mode="wait">
          {status === "sealed" ? (
            <motion.div
              key="sealed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center py-10 text-center"
            >
              <WaxSeal animate={!reduced} />
              <h3 className="mt-6 text-2xl text-[var(--color-wood)]">
                Your letter is sealed and sent
              </h3>
              <p className="mt-2 text-[var(--color-wood)]/80">
                Thank you for reaching out. A reply will travel back to you.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 text-sm text-[var(--color-wood)] underline underline-offset-4 hover:text-[var(--color-gold-aged)]"
              >
                Write another
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={onSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
              noValidate
            >
              <Field label="Your Name" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className={inputCls}
                />
              </Field>
              <Field label="Your Email" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={inputCls}
                />
              </Field>
              <Field label="Your Message" htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className={`${inputCls} resize-y`}
                />
              </Field>

              {/* Honeypot (hidden from users & AT) */}
              <div className="hidden" aria-hidden>
                <label>
                  Company
                  <input name="company" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              {error ? (
                <p role="alert" className="text-sm text-[#8a2d2d]">
                  {error}
                </p>
              ) : null}

              <div className="flex items-center gap-4 pt-2">
                <GlyphButton
                  as="button"
                  type="submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Sealing…
                    </>
                  ) : (
                    "Seal & Send"
                  )}
                </GlyphButton>
                <span className="text-xs text-[var(--color-wood)]/60" aria-live="polite">
                  {status === "sending" ? "Dispatching your message…" : ""}
                </span>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-sm border border-[var(--color-wood)]/40 bg-[var(--color-ivory)]/60 px-4 py-2.5 text-[var(--color-wood)] placeholder:text-[var(--color-wood)]/40 focus:border-[var(--color-gold-aged)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--color-gold-aged)]";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.15em] text-[var(--color-wood)]"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function WaxSeal({ animate }: { animate: boolean }) {
  return (
    <motion.div
      initial={animate ? { scale: 0, rotate: -40 } : false}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 14 }}
      className="relative flex h-24 w-24 items-center justify-center rounded-full"
      style={{
        background:
          "radial-gradient(circle at 35% 30%, #9c3b3b, #6e2525 70%)",
        boxShadow: "inset -4px -6px 10px rgba(0,0,0,0.4), 0 6px 14px rgba(0,0,0,0.3)",
      }}
      aria-hidden
    >
      <span className="font-[family-name:var(--font-display)] text-3xl text-[#e9c9a0]">
        W
      </span>
    </motion.div>
  );
}
