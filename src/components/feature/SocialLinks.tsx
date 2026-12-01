interface SocialLinksProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
}

// PLACEHOLDER: confirm the official social profile URLs with the client
const LINKS = [
  {
    icon: "ri-facebook-fill",
    href: "https://www.facebook.com/",
    label: "Facebook",
  },
  {
    icon: "ri-instagram-line",
    href: "https://www.instagram.com/",
    label: "Instagram",
  },
  {
    icon: "ri-linkedin-fill",
    href: "https://www.linkedin.com/",
    label: "LinkedIn",
  },
  {
    icon: "ri-youtube-fill",
    href: "https://www.youtube.com/",
    label: "YouTube",
  },
  {
    icon: "ri-google-fill",
    href: "https://www.google.com/maps",
    label: "Google Business Profile",
  },
];

export default function SocialLinks({
  variant = "light",
  size = "md",
}: SocialLinksProps) {
  const dim = size === "sm" ? "w-9 h-9 text-sm" : "w-11 h-11 text-base";
  const cls =
    variant === "dark"
      ? "border-background-50/25 text-background-100 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500"
      : "border-foreground-950/15 text-foreground-800 hover:bg-foreground-950 hover:text-background-50 hover:border-foreground-950";

  return (
    <div className="flex items-center gap-2">
      {LINKS.map((l) => (
        <a
          key={l.icon}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={l.label}
          className={`${dim} rounded-full border flex items-center justify-center cursor-pointer transition-all`}
        >
          <i className={l.icon} />
        </a>
      ))}
    </div>
  );
}

export const SOCIAL_LINKS = LINKS;
