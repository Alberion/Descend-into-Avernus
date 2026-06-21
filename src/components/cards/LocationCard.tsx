import type { HTMLAttributes, CSSProperties, ReactNode } from "react";
import type { ElementName } from "../../lib/types";
import { Card } from "./Card";
import { Badge } from "../core/Badge";

export interface LocationCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "style"> {
  name: ReactNode;
  region?: ReactNode;
  element?: ElementName;
  /** short mood word, e.g. "Tense", "Sacred" */
  mood?: ReactNode;
  /** image url; falls back to elemental gradient */
  banner?: string;
  description?: ReactNode;
  /** points of interest */
  points?: string[];
  discovered?: boolean;
  style?: CSSProperties;
}

/**
 * LocationCard — a place in the world archive. A banner crest (image or
 * elemental gradient), name, region, mood tag, and a short description with
 * optional point-of-interest chips.
 */
export function LocationCard({
  name,
  region,
  element = "stone",
  mood,
  banner,
  description,
  points = [],
  discovered = true,
  className = "",
  style = {},
  ...rest
}: LocationCardProps) {
  return (
    <Card
      variant="raised"
      element={element}
      interactive
      padding="none"
      className={`ac-location-card ${className}`}
      style={{ width: 320, ...style }}
      {...rest}
    >
      <div
        style={{
          position: "relative",
          height: 140,
          overflow: "hidden",
          background: banner
            ? `center/cover no-repeat url(${banner})`
            : `linear-gradient(150deg, var(--el-${element}-soft), var(--color-deep) 75%), radial-gradient(120% 80% at 80% 10%, var(--el-${element}-glow), transparent 60%)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, transparent 40%, var(--surface-card-raised) 100%)",
          }}
        />
        <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 8 }}>
          {mood && (
            <Badge tone="arcane" size="sm" variant="solid">
              {mood}
            </Badge>
          )}
          {!discovered && (
            <Badge tone="neutral" size="sm" variant="outline">
              Undiscovered
            </Badge>
          )}
        </div>
        <div style={{ position: "absolute", left: 14, bottom: 12, right: 14 }}>
          {region && (
            <span
              style={{
                display: "block",
                fontFamily: "var(--font-heading)",
                fontSize: "var(--text-2xs)",
                letterSpacing: "var(--tracking-caps)",
                textTransform: "uppercase",
                color: "var(--text-faint)",
              }}
            >
              {region}
            </span>
          )}
          <Card.Title
            style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", marginTop: 2 }}
          >
            {name}
          </Card.Title>
        </div>
      </div>

      <div style={{ padding: "var(--space-5)" }}>
        {description && <Card.Body style={{ color: "var(--text-muted)" }}>{description}</Card.Body>}
        {points.length > 0 && (
          <div style={{ marginTop: 14 }}>
            <Card.Label style={{ display: "block", marginBottom: 8 }}>Points of Interest</Card.Label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              {points.map((p, i) => (
                <span
                  key={i}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-xs)",
                    color: "var(--text-body)",
                    padding: "4px 10px",
                    borderRadius: "var(--radius-pill)",
                    background: "var(--color-deep)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
