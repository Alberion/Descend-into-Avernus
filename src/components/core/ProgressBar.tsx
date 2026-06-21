import type { HTMLAttributes, CSSProperties, ReactNode } from "react";
import type { ElementName } from "../../lib/types";

export type ProgressTone = "gold" | "arcane" | "success" | "danger";
export type ProgressSize = "sm" | "md" | "lg";

export interface ProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, "style"> {
  value?: number;
  max?: number;
  element?: ElementName;
  /** Used when no element is set. */
  tone?: ProgressTone;
  size?: ProgressSize;
  showValue?: boolean;
  label?: ReactNode;
  glow?: boolean;
  style?: CSSProperties;
}

/**
 * ProgressBar — a slim track for quest progress, XP toward next level,
 * relationship meters, and objective completion. Optional element/rarity tint,
 * a soft inner sheen, and an inline label.
 */
export function ProgressBar({
  value = 0,
  max = 100,
  element,
  tone = "gold",
  size = "md",
  showValue = false,
  label,
  glow = false,
  className = "",
  style = {},
  ...rest
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const toneColor =
    {
      gold: "var(--color-gold)",
      arcane: "var(--color-arcane)",
      success: "var(--color-success)",
      danger: "var(--color-danger)",
    }[tone] || "var(--color-gold)";
  const accent = element ? `var(--el-${element})` : toneColor;
  const accentGlow = element
    ? `var(--el-${element}-glow)`
    : tone === "arcane"
      ? "var(--glow-arcane)"
      : "var(--glow-gold)";
  const h = { sm: 6, md: 9, lg: 13 }[size];

  return (
    <div
      className={`ac-progress ${className}`}
      style={{ display: "flex", flexDirection: "column", gap: 6, ...style }}
      {...rest}
    >
      {(label || showValue) && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          {label && (
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "var(--text-2xs)",
                fontWeight: 600,
                letterSpacing: "var(--tracking-caps)",
                textTransform: "uppercase",
                color: "var(--text-muted)",
              }}
            >
              {label}
            </span>
          )}
          {showValue && (
            <span
              style={{
                fontFamily: "var(--font-numeric)",
                fontSize: "var(--text-xs)",
                fontWeight: 700,
                color: "var(--text-muted)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {value}
              <span style={{ color: "var(--text-faint)" }}> / {max}</span>
            </span>
          )}
        </div>
      )}
      <div
        style={{
          position: "relative",
          height: h,
          width: "100%",
          background: "var(--color-abyss)",
          borderRadius: "var(--radius-pill)",
          border: "1px solid var(--border-subtle)",
          overflow: "hidden",
          boxShadow: "var(--shadow-inset)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: `${pct}%`,
            borderRadius: "var(--radius-pill)",
            background: `linear-gradient(90deg, color-mix(in srgb, ${accent} 78%, black) 0%, ${accent} 100%)`,
            boxShadow: glow ? `0 0 12px ${accentGlow}` : "none",
            transition: "width var(--dur-slow) var(--ease-out)",
          }}
        >
          <span
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(255,255,255,0.28), transparent 60%)",
              borderRadius: "inherit",
            }}
          />
        </div>
      </div>
    </div>
  );
}
