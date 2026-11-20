"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

type Variant = "primary" | "ghost" | "quiet";

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
}

interface ButtonProps extends BaseProps {
  as?: "button";
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

interface LinkProps extends BaseProps {
  as: "link";
  href: string;
  external?: boolean;
}

type Props = ButtonProps | LinkProps;

const variantClasses: Record<Variant, string> = {
  primary:
    "border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)]/80 text-[var(--color-parchment)]",
  ghost:
    "border-[var(--color-border)] bg-transparent text-[var(--color-parchment)] hover:border-[var(--color-gold-aged)]",
  quiet:
    "border-transparent bg-transparent text-[var(--color-ivory)]/80 hover:text-[var(--color-parchment)]",
};

export function GlyphButton(props: Props) {
  const { sfx } = useAudio();
  const reduced = usePrefersReducedMotion();
  const variant = props.variant ?? "primary";

  const shared =
    `group relative inline-flex items-center justify-center gap-2 rounded-sm border px-6 py-3 ` +
    `font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.18em] ` +
    `transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ` +
    `${variantClasses[variant]} ${props.className ?? ""}`;

  const glow = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{
        boxShadow:
          "0 0 0 1px rgba(195,164,106,0.5), 0 0 22px 2px rgba(195,164,106,0.28), inset 0 0 18px rgba(195,164,106,0.12)",
      }}
    />
  );

  const inner = (
    <>
      {variant === "primary" ? glow : null}
      <span className="relative z-10 inline-flex items-center gap-2">
        {props.children}
      </span>
    </>
  );

  const hoverProps = reduced
    ? {}
    : { whileHover: { y: -2 }, whileTap: { y: 0, scale: 0.98 } };

  if (props.as === "link") {
    const { href, external, ariaLabel } = props;
    if (external) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={shared}
          aria-label={ariaLabel}
          onMouseEnter={() => sfx("hover")}
          onClick={() => sfx("select")}
          {...hoverProps}
        >
          {inner}
        </motion.a>
      );
    }
    return (
      <motion.div {...hoverProps} className="inline-block">
        <Link
          href={href}
          className={shared}
          aria-label={ariaLabel}
          onMouseEnter={() => sfx("hover")}
          onClick={() => sfx("page")}
        >
          {inner}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={props.type ?? "button"}
      onClick={() => {
        sfx("select");
        props.onClick?.();
      }}
      onMouseEnter={() => sfx("hover")}
      disabled={props.disabled}
      aria-label={props.ariaLabel}
      className={shared}
      {...hoverProps}
    >
      {inner}
    </motion.button>
  );
}
