import type { HTMLAttributes, CSSProperties } from "react";

interface Band {
  min: number;
  max: number;
  label: string;
  color: string;
}

const BANDS: Band[] = [
  { min: -100, max: -60, label: "Hostile", color: "var(--el-blood)" },
  { min: -60, max: -20, label: "Wary", color: "var(--color-warning)" },
  { min: -20, max: 20, label: "Neutral", color: "var(--text-muted)" },
  { min: 20, max: 60, label: "Friendly", color: "var(--el-nature)" },
  { min: 60, max: 101, label: "Allied", color: "var(--el-light)" },
];

export interface RelationshipMeterProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "style"> {
  /** -100..100 */
  value?: number;
  showLabel?: boolean;
  style?: CSSProperties;
}

/**
 * RelationshipMeter — a diverging hostile↔allied gauge for NPC and faction
 * standing. A center-anchored track with a tinted fill and a band label.
 */
export function RelationshipMeter({
  value = 0,
  showLabel = true,
  className = "",
  style = {},
  ...rest
}: RelationshipMeterProps) {
  const v = Math.max(-100, Math.min(100, value));
  const band = BANDS.find((b) => v >= b.min && v < b.max) || BANDS[2];
  const half = Math.abs(v) / 2; // 0..50 (% of full width)
  const positive = v >= 0;

  return (
    <div className={`ac-relationship-meter ${className}`} style={style} {...rest}>
      {showLabel && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 6,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "var(--text-2xs)",
              letterSpacing: "var(--tracking-caps)",
              textTransform: "uppercase",
              color: "var(--text-faint)",
            }}
          >
            Standing
          </span>
          <span
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "var(--text-xs)",
              fontWeight: 700,
              letterSpacing: "var(--tracking-wide)",
              textTransform: "uppercase",
              color: band.color,
            }}
          >
            {band.label}
          </span>
        </div>
      )}
      <div
        style={{
          position: "relative",
          height: 8,
          background: "var(--color-abyss)",
          borderRadius: "var(--radius-pill)",
          border: "1px solid var(--border-subtle)",
          boxShadow: "var(--shadow-inset)",
        }}
      >
        {/* center tick */}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "50%",
            top: -2,
            bottom: -2,
            width: 1.5,
            transform: "translateX(-50%)",
            background: "var(--border-strong)",
          }}
        />
        {/* fill from center */}
        <span
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            [positive ? "left" : "right"]: "50%",
            width: `${half}%`,
            background: `linear-gradient(${positive ? "90deg" : "270deg"}, transparent, ${band.color})`,
            borderRadius: "var(--radius-pill)",
            boxShadow: `0 0 10px color-mix(in srgb, ${band.color} 55%, transparent)`,
            transition: "width var(--dur-base) var(--ease-out)",
          }}
        />
      </div>
    </div>
  );
}
