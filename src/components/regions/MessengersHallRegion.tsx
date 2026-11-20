"use client";

import { Mail, FileText, ScrollText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import type { Region, SocialLink } from "@/content/types";
import { socialLinks } from "@/content/social";
import { RegionShell } from "@/components/scenes/RegionShell";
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
    <RegionShell
      region={region}
      intro="A high tower where messages are sealed and sent to distant lands."
      background={
        <>
          <div className="absolute inset-0 texture-stone" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 15%, rgba(195,106,127,0.2), transparent 70%)",
            }}
          />
          <Particles mode="motes" density="low" color="195, 106, 127" />
        </>
      }
    >
      <Reveal>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {socialLinks.map((link) => (
            <li key={link.id}>
              <SocialCard link={link} />
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.1} className="mt-14">
        <h2 className="mb-2 text-center text-2xl">Send a Letter</h2>
        <p className="mb-8 text-center text-sm text-[var(--color-ivory)]/70">
          Write a message; it will be sealed and dispatched.
        </p>
        <ContactLetter />
      </Reveal>
    </RegionShell>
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
        <span className="font-[family-name:var(--font-display)] tracking-wide text-[var(--color-parchment)]">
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
