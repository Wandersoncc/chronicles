import type { SocialLink } from "./types";

/**
 * The Messenger's Hall — outbound links.
 * href is null until the owner provides the real address.
 * The UI renders null links as "coming soon" rather than broken buttons.
 */
export const socialLinks: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: null,
    icon: "github",
    placeholder: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: null,
    icon: "linkedin",
    placeholder: true,
  },
  {
    id: "email",
    label: "E-mail",
    href: null,
    icon: "mail",
    placeholder: true,
  },
  {
    id: "resume",
    label: "Curriculum / Résumé",
    href: null,
    icon: "file",
    placeholder: true,
  },
];

/** Address the contact form posts to. The API logs and validates submissions. */
export const contactEndpoint = "/api/contact";
