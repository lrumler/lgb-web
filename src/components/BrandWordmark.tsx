import Image from "next/image";

interface BrandWordmarkProps {
  /** Optional small line below the wordmark (e.g. tagline). */
  subtitle?: string | null;
  /** Center-align (used in hero contexts). Defaults to left-aligned. */
  centered?: boolean;
  /** Visual size. Defaults to "md" (header-appropriate). */
  size?: "sm" | "md" | "lg";
}

/**
 * BrandWordmark — the canonical Let's Go Bird lockup.
 *
 * Mirrors apps/mobile/src/components/BrandWordmark.tsx so web and app share
 * the same two-color treatment: "Let's Go" in brand-dark, "Bird!" in
 * brand-orange, set in Unbounded ExtraBold paired with the Wobbly portrait.
 *
 * Use anywhere the brand needs to appear (header, hero, footer, share cards).
 */
export function BrandWordmark({
  subtitle = null,
  centered = false,
  size = "md",
}: BrandWordmarkProps) {
  const logoSize = size === "sm" ? 40 : size === "lg" ? 72 : 52;
  const titleSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-3xl" : "text-lg";
  const subtitleSize = size === "lg" ? "text-sm" : "text-xs";

  return (
    <div
      className={`lgb-wordmark flex items-center gap-3 ${
        centered ? "justify-center text-center" : ""
      }`}
    >
      <span className="lgb-logo-lockup relative block shrink-0 overflow-hidden rounded-full bg-[#ffdb74] ring-2 ring-[#103D36]"
        style={{ width: logoSize, height: logoSize }}>
        <Image src="/first-flock.png" alt="" fill sizes="144px"
          className="origin-[48%_28%] scale-[1.86] object-contain"
          priority={size !== "sm"} draggable={false} />
      </span>
      <div className="leading-tight">
        <div
          className={`lgb-wordmark-title font-display font-extrabold tracking-tight ${titleSize}`}
        >
          <span className="text-brand-dark">Let&rsquo;s Go</span>{" "}
          <span className="text-brand-orange">Bird!</span>
        </div>
        {subtitle ? (
          <div
            className={`mt-0.5 font-medium text-muted-fg ${subtitleSize}`}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
    </div>
  );
}

