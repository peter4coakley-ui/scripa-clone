interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

const LOGO_SRC =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/7b3d524b-90d1-4d64-934a-3ce6016a4a5f_compressed_Scripa-Group-Logo-black-transparent.png.webp";

/**
 * The Scripa Group official wordmark.
 * Renders the supplied brand logo asset across the site.
 */
export default function Logo({ size = "md" }: LogoProps) {
  const heights: Record<NonNullable<LogoProps["size"]>, string> = {
    sm: "h-7",
    md: "h-9",
    lg: "h-12",
  };

  return (
    <img
      src={LOGO_SRC}
      alt="The Scripa Group"
      title="The Scripa Group real estate brokerage"
      className={`${heights[size]} w-auto object-contain select-none`}
      draggable={false}
    />
  );
}
