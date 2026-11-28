"use client";

import { Mail, FileText, ScrollText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import type { Region, SocialLink } from "@/content/types";
import { socialLinks } from "@/content/social";
import { RegionChrome } from "@/components/scenes/RegionChrome";
import { Reveal } from "@/components/ui/Reveal";
import { Particles } from "@/components/atmosphere/Particles";
import { ContactLetter } from "@/components/contact/ContactLetter";

const ICONS = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
  file: FileText,
  scroll: ScrollText,
} as const;

/**
 * The Messenger's Hall — outbound links and a letter-style contact form.
 * Links without a real address render as "coming soon" instead of broken
 * buttons, keeping the promise that nothing fake is shown as real.
 */
export function MessengersHallRegion({ region }: { region: Region }) {
  return (
    <RegionChrome
      region={region}
      eyebrow="Contact · The Messenger's Hall"
      title="The Messenger's Hall"
      lede="A high tower of correspondence — where a letter is written on parchment, sealed with wax, and sent to distant lands."
      ambient={
        <>
          {/* dusk tower — terracotta/rose over deep stone */}
          <div className="absolute inset-0 bg-[#1b1418]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(55% 55% at 78% 18%, rgba(205,120,90,0.3), transparent 70%), radial-gradient(55% 55% at 20% 90%, rgba(150,70,90,0.28), transparent 72%)",
            }}
          />
          <Particles mode="motes" density="low" color="210, 150, 120" />
        </>
      }
    >
      {/* Desk layout: letter on the left, dispatch routes on the right */}
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <ContactLetter />
        </Reveal>

        <Reveal delay={0.1}>
          <p
            className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--color-gold-aged)]"
            style={{ fontFamily: "var(--font-cinzel), serif" }}
          >
            Dispatch Routes
          </p>
          <ul className="flex flex-col gap-3">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <SocialCard link={link} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </RegionChrome>
  );
}

function SocialCard({ link }: { link: SocialLink }) {
  const Icon = ICONS[link.icon];
  const disabled = !link.href;

  const content = (
    <>
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold-aged)]/60 text-[var(--color-gold-aged)]">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span className="flex flex-col">
        <span className="tracking-wide text-[var(--color-parchment)]" style={{ fontFamily: "var(--font-cinzel), serif" }}>
          {link.label}
        </span>
        <span className="text-xs text-[var(--color-ivory)]/55">
          {disabled ? "Link coming soon" : "Open"}
        </span>
      </span>
    </>
  );

  if (disabled) {
    return (
      <div
        className="flex cursor-not-allowed items-center gap-4 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]/30 px-5 py-4 opacity-70"
        aria-disabled="true"
        title="This link has not been provided yet."
      >
        {content}
      </div>
    );
  }

  return (
    <a
      href={link.href!}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]/40 px-5 py-4 transition-all hover:border-[var(--color-gold-aged)] hover:shadow-[0_0_16px_rgba(195,164,106,0.2)]"
    >
      {content}
    </a>
  );
}
