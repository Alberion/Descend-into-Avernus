import type { HTMLAttributes, CSSProperties } from "react";
import type { Rarity } from "../../lib/types";

export type RarityBadgeVariant = "soft" | "solid";
export type RarityBadgeSize = "sm" | "md";

export interface RarityBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "style"> {
  rarity?: Rarity;
  variant?: RarityBadgeVariant;
  size?: RarityBadgeSize;
  style?: CSSProperties;
}

function colorVar(r: Rarity) {
  return `var(--rarity-${r})`;
}

/**
 * RarityBadge — item/reward tier marker. Escalates color + glow by tier,
 * matching the rarity tokens used on ItemCard.
 */
export function RarityBadge({
  rarity = "common",
  variant = "soft",
  size = "md",
  className = "",
  style = {},
  ...rest
}: RarityBadgeProps) {
  const color = `var(--rarity-${rarity})`;
  const glow = `var(--rarity-${rarity}-glow)`;
  const dims =
    size === "sm"
      ? { padding: "3px 9px", fontSize: "var(--text-2xs)" }
      : { padding: "4px 12px", fontSize: "var(--text-xs)" };

  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: dims.padding,
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-heading)",
    fontWeight: 600,
    fontSize: dims.fontSize,
    letterSpacing: "var(--tracking-caps)",
    textTransform: "uppercase",
    lineHeight: 1,
    whiteSpace: "nowrap",
  };
  const skins: Record<RarityBadgeVariant, CSSProperties> = {
    soft: {
      background: `color-mix(in srgb, ${colorVar(rarity)} 14%, transparent)`,
      color: color,
      border: `1px solid color-mix(in srgb, ${colorVar(rarity)} 45%, transparent)`,
    },
    solid: {
      background: color,
      color: "#10142A",
      border: `1px solid ${color}`,
      boxShadow: rarity === "common" ? "none" : `0 0 16px ${glow}`,
    },
  };
  return (
    <span
      className={`ac-rarity-badge rarity-${rarity} ${className}`}
      style={{ ...base, ...skins[variant], ...style }}
      {...rest}
    >
      <span
        aria-hidden="true"
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: variant === "solid" ? "#10142A" : color,
          boxShadow:
            variant === "soft" && rarity !== "common" ? `0 0 6px ${glow}` : "none",
        }}
      />
      {rarity}
    </span>
  );
}
