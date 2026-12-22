import type { ReactElement } from "react";

type IconProps = { className?: string };

/* ------------------------------- brand marks ------------------------------ */
/* Hand-drawn vector marks, single-colour, legible down to 16px.              */

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M13.4 21v-7.9h2.6l.4-3.1h-3V8.1c0-.9.25-1.5 1.5-1.5h1.6V3.8c-.28-.04-1.24-.12-2.35-.12-2.32 0-3.9 1.42-3.9 4.02v2.22H7.65v3.1h2.6V21h3.15Z"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <rect
        x="3.4"
        y="3.4"
        width="17.2"
        height="17.2"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.9" r="1.25" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        d="M12 3.1a8.85 8.85 0 0 0-7.5 13.55L3.3 20.9l4.35-1.14A8.85 8.85 0 1 0 12 3.1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        fill="currentColor"
        d="M9.15 7.9c.18-.4.37-.41.62-.42h.53c.17 0 .35 0 .52.47l.79 1.86c.09.22.02.4-.08.56l-.45.58c-.13.17-.15.32-.07.51.5 1 1.45 1.86 2.55 2.42.2.1.37.09.5-.07l.53-.65c.15-.18.3-.18.5-.09l1.72.82c.22.1.31.24.3.44-.03.72-.5 1.36-1.03 1.56-.44.17-1.02.2-1.63.02-1.6-.4-3.02-1.32-4.12-2.53-1-1.1-1.7-2.42-1.9-3.66-.1-.72.02-1.5.42-2.12Z"
      />
    </svg>
  );
}

export function TikTokIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M16.35 2.9h-2.98v11.72a2.42 2.42 0 1 1-2.42-2.42c.2 0 .42.03.62.09v-3.02a5.4 5.4 0 1 0 4.68 5.34V9.32a6.3 6.3 0 0 0 3.55 1.12v-2.98a3.55 3.55 0 0 1-3.45-4.56Z"
      />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M3.1 2.7h4.36l4.72 6.28 5.35-6.28h2.34l-6.62 7.77 7.03 10.83h-4.36l-5.02-7.03-5.8 7.03H2.68l7.2-8.43L3.1 2.7Zm2.3 1.44 10.8 15.72h1.86L7.26 4.14H5.4Z"
      />
    </svg>
  );
}

export function YouTubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <rect
        x="2.5"
        y="5.4"
        width="19"
        height="13.2"
        rx="4.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path fill="currentColor" d="M10.15 9.15 15.5 12l-5.35 2.85V9.15Z" />
    </svg>
  );
}

/* --------------------------------- links --------------------------------- */

export type Social = {
  name: string;
  handle: string;
  href: string;
  Icon: (p: IconProps) => ReactElement;
};

/* The store takes orders and questions on WhatsApp only: no other channels yet. */
export const WHATSAPP_NUMBER = "97433512416";
export const WHATSAPP_DISPLAY = "+974 3351 2416";

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const SOCIALS: Social[] = [
  {
    name: "واتساب",
    handle: WHATSAPP_DISPLAY,
    href: whatsappLink(),
    Icon: WhatsAppIcon,
  },
  {
    name: "انستقرام",
    handle: "@party.time.qatar",
    href: "https://www.instagram.com/party.time.qatar",
    Icon: InstagramIcon,
  },
  {
    name: "تيك توك",
    handle: "@party.time.qatar",
    href: "https://www.tiktok.com/@party.time.qatar",
    Icon: TikTokIcon,
  },
  {
    name: "فيسبوك",
    handle: "Party Time Qatar",
    href: "https://www.facebook.com/profile.php?id=100063753368500",
    Icon: FacebookIcon,
  },
];

export function SocialRow({
  size = 40,
  tone = "light",
  className = "",
}: {
  size?: number;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIALS.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={name}
            title={name}
            className={`flex items-center justify-center border transition-colors duration-200 ${
              tone === "dark"
                ? "border-paper/25 text-paper hover:border-marigold hover:bg-marigold hover:text-ink"
                : "border-rule text-ink hover:border-pomegranate hover:bg-pomegranate hover:text-paper"
            }`}
            style={{ width: size, height: size }}
          >
            <Icon className="h-[46%] w-[46%]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
