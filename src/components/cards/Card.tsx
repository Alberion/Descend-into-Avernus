import type { HTMLAttributes, CSSProperties, ReactNode, MouseEvent } from "react";
import type { ElementName, Rarity } from "../../lib/types";

export type CardVariant = "base" | "raised" | "glass" | "parchment" | "magical";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "style"> {
  variant?: CardVariant;
  /** Optional element name → themed top accent + border tint. */
  element?: ElementName;
  /** Optional rarity tier → tinted border + glow. */
  rarity?: Rarity;
  /** Hover lift + glow. */
  interactive?: boolean;
  /** Thin top accent bar when element/rarity set. */
  accentEdge?: boolean;
  padding?: CardPadding;
  style?: CSSProperties;
  children?: ReactNode;
}

interface SurfaceStyle {
  background: string;
  border: string;
  boxShadow: string;
  backdropFilter?: string;
  color?: string;
}

/**
 * Card — the foundation of Arcane Codex. A framed surface with optional
 * gilded/elemental border, raised/glass treatments, and an element or rarity
 * accent. All content cards (quest, character, item, …) build on this.
 */
function CardRoot({
  variant = "base",
  element,
  rarity,
  interactive = false,
  accentEdge = true,
  padding = "lg",
  className = "",
  style = {},
  children,
  ...rest
}: CardProps) {
  const accent = element
    ? `var(--el-${element})`
    : rarity
      ? `var(--rarity-${rarity})`
      : null;
  const accentGlow = element
    ? `var(--el-${element}-glow)`
    : rarity
      ? `var(--rarity-${rarity}-glow)`
      : "var(--glow-gold)";
  const pads = { none: 0, sm: "var(--space-4)", md: "var(--space-5)", lg: "var(--space-6)" }[
    padding
  ];

  const surfaces: Record<CardVariant, SurfaceStyle> = {
    base: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-subtle)",
      boxShadow: "var(--shadow-card-soft)",
    },
    raised: {
      background: "var(--surface-card-raised)",
      border: "1px solid var(--border-default)",
      boxShadow: "var(--shadow-card)",
    },
    glass: {
      background: "var(--surface-glass)",
      border: "1px solid var(--border-strong)",
      boxShadow: "var(--shadow-card)",
      backdropFilter: "blur(10px)",
    },
    parchment: {
      background:
        "linear-gradient(160deg, var(--color-parchment) 0%, var(--color-parchment-deep) 100%)",
      border: "1px solid var(--color-parchment-deep)",
      boxShadow: "var(--shadow-card-soft)",
      color: "var(--color-parchment-ink)",
    },
    magical: {
      background: "linear-gradient(165deg, var(--surface-card-raised) 0%, var(--color-deep) 100%)",
      border: "1px solid var(--border-gold)",
      boxShadow:
        "var(--shadow-card), 0 0 28px color-mix(in srgb, var(--color-gold) 14%, transparent)",
    },
  };

  const base: CSSProperties = {
    position: "relative",
    borderRadius: "var(--radius-card)",
    padding: pads,
    overflow: "hidden",
    transition:
      "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)",
    ...surfaces[variant],
    ...(accent ? { borderColor: `color-mix(in srgb, ${accent} 38%, transparent)` } : {}),
    ...style,
  };

  const onEnter = (e: MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    e.currentTarget.style.transform = "translateY(-3px)";
    e.currentTarget.style.boxShadow = `var(--shadow-raised), 0 0 26px ${accentGlow}`;
    if (accent) e.currentTarget.style.borderColor = `color-mix(in srgb, ${accent} 70%, transparent)`;
  };
  const onLeave = (e: MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = surfaces[variant].boxShadow;
    if (accent) e.currentTarget.style.borderColor = `color-mix(in srgb, ${accent} 38%, transparent)`;
  };

  return (
    <div
      className={`ac-card ${rarity ? "rarity-" + rarity : ""} ${element ? "el-" + element : ""} ${className}`}
      style={base}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      {...rest}
    >
      {accent && accentEdge && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            boxShadow: `0 0 10px ${accentGlow}`,
          }}
        />
      )}
      {children}
    </div>
  );
}

interface SlotProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  style?: CSSProperties;
}

function CardTitle({ children, style = {}, ...rest }: SlotProps) {
  return (
    <h3
      style={{
        margin: 0,
        fontFamily: "var(--font-heading)",
        fontWeight: 600,
        fontSize: "var(--text-lg)",
        letterSpacing: "var(--tracking-wide)",
        color: "var(--text-heading)",
        lineHeight: "var(--leading-snug)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </h3>
  );
}

function CardLabel({ children, style = {}, ...rest }: SlotProps) {
  return (
    <span
      style={{
        fontFamily: "var(--font-heading)",
        fontWeight: 600,
        fontSize: "var(--text-2xs)",
        letterSpacing: "var(--tracking-caps)",
        textTransform: "uppercase",
        color: "var(--text-faint)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}

function CardBody({ children, style = {}, ...rest }: SlotProps) {
  return (
    <p
      style={{
        margin: 0,
        fontFamily: "var(--font-body)",
        fontSize: "var(--text-sm)",
        lineHeight: "var(--leading-normal)",
        color: "var(--text-muted)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </p>
  );
}

/** Card with consistent internal-rhythm subcomponents. */
export const Card = Object.assign(CardRoot, {
  Title: CardTitle,
  Label: CardLabel,
  Body: CardBody,
});
