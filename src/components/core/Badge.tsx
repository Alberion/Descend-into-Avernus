import type { HTMLAttributes, CSSProperties, ReactNode } from "react";

export type BadgeTone =
  | "neutral"
  | "gold"
  | "arcane"
  | "success"
  | "warning"
  | "danger"
  | "info";
export type BadgeVariant = "soft" | "solid" | "outline";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "style"> {
  tone?: BadgeTone;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  iconLeft?: ReactNode;
  style?: CSSProperties;
  children?: ReactNode;
}

/**
 * Badge — small status/label marker for quest states, content tags, and
 * inline emphasis. Semantic tones map to the functional color set; "gold" and
 * "arcane" carry brand accents.
 */
export function Badge({
  tone = "neutral",
  variant = "soft",
  size = "md",
  dot = false,
  iconLeft,
  className = "",
  style = {},
  children,
  ...rest
}: BadgeProps) {
  const map: Record<BadgeTone, { c: string; s: string }> = {
    neutral: { c: "var(--text-muted)", s: "var(--color-slate)" },
    gold: { c: "var(--color-gold-bright)", s: "var(--color-gold)" },
    arcane: { c: "var(--color-arcane-bright)", s: "var(--color-arcane)" },
    success: { c: "#7FC98A", s: "var(--color-success)" },
    warning: { c: "#F0C06A", s: "var(--color-warning)" },
    danger: { c: "#E08070", s: "var(--color-danger)" },
    info: { c: "var(--color-arcane-bright)", s: "var(--color-info)" },
  };
  const t = map[tone] || map.neutral;
  const dims =
    size === "sm"
      ? { padding: "2px 8px", fontSize: "var(--text-2xs)", gap: 5 }
      : { padding: "4px 11px", fontSize: "var(--text-xs)", gap: 6 };

  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: dims.gap,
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
  const skins: Record<BadgeVariant, CSSProperties> = {
    soft: {
      background: `color-mix(in srgb, ${t.s} 16%, transparent)`,
      color: t.c,
      border: `1px solid color-mix(in srgb, ${t.s} 42%, transparent)`,
    },
    solid: { background: t.s, color: "#10142A", border: `1px solid ${t.s}` },
    outline: {
      background: "transparent",
      color: t.c,
      border: `1px solid color-mix(in srgb, ${t.s} 55%, transparent)`,
    },
  };
  return (
    <span
      className={`ac-badge ${className}`}
      style={{ ...base, ...skins[variant], ...style }}
      {...rest}
    >
      {dot && (
        <span
          aria-hidden="true"
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: variant === "solid" ? "#10142A" : t.s,
          }}
        />
      )}
      {iconLeft}
      {children}
    </span>
  );
}
