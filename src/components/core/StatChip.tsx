import type { HTMLAttributes, CSSProperties, ReactNode } from "react";
import type { ElementName } from "../../lib/types";

export type StatChipSize = "sm" | "md" | "lg";

export interface StatChipProps extends Omit<HTMLAttributes<HTMLDivElement>, "style"> {
  label: ReactNode;
  value: ReactNode;
  /** Small trailing unit/suffix, e.g. "XP", "/ 20". */
  sub?: ReactNode;
  element?: ElementName;
  align?: "left" | "center";
  size?: StatChipSize;
  style?: CSSProperties;
}

/**
 * StatChip — a compact stat/attribute readout: a small label over a numeric
 * value, optionally with a tier color. Used on character cards, battle
 * summaries, and reward strips.
 */
export function StatChip({
  label,
  value,
  sub,
  element,
  align = "left",
  size = "md",
  className = "",
  style = {},
  ...rest
}: StatChipProps) {
  const accent = element ? `var(--el-${element})` : "var(--color-gold)";
  const dims = {
    sm: { val: "var(--text-md)", lab: "var(--text-2xs)", pad: "8px 10px" },
    md: { val: "var(--text-xl)", lab: "var(--text-2xs)", pad: "10px 14px" },
    lg: { val: "var(--text-2xl)", lab: "var(--text-xs)", pad: "14px 18px" },
  }[size];

  const wrap: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: align === "center" ? "center" : "flex-start",
    gap: 3,
    padding: dims.pad,
    background: "var(--color-deep)",
    borderRadius: "var(--radius-md)",
    border: "1px solid var(--border-subtle)",
    minWidth: 64,
    textAlign: align,
    ...style,
  };
  return (
    <div className={`ac-stat-chip ${className}`} style={wrap} {...rest}>
      <span
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: dims.lab,
          fontWeight: 600,
          letterSpacing: "var(--tracking-caps)",
          textTransform: "uppercase",
          color: "var(--text-faint)",
          display: "flex",
          alignItems: "center",
          gap: 5,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-numeric)",
          fontWeight: 700,
          fontVariantNumeric: "tabular-nums",
          fontSize: dims.val,
          color: accent,
          lineHeight: 1,
          display: "flex",
          alignItems: "baseline",
          gap: 4,
        }}
      >
        {value}
        {sub && (
          <span style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)", fontWeight: 600 }}>
            {sub}
          </span>
        )}
      </span>
    </div>
  );
}
