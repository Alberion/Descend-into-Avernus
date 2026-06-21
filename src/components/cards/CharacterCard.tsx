import type { HTMLAttributes, CSSProperties, ReactNode } from "react";
import type { ElementName } from "../../lib/types";
import { Card } from "./Card";
import { ElementBadge } from "../elemental/ElementBadge";
import { ElementSigil } from "../elemental/ElementSigil";
import { StatChip } from "../core/StatChip";
import { ProgressBar } from "../core/ProgressBar";

export interface CharacterStat {
  label: ReactNode;
  value: ReactNode;
  sub?: ReactNode;
  element?: ElementName;
}

export interface CharacterCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "style" | "title"> {
  name: ReactNode;
  /** class / role line, e.g. "Tidecaller · Cleric" */
  title?: ReactNode;
  element?: ElementName;
  level?: number;
  /** image url; falls back to an elemental crest */
  portrait?: string;
  xp?: { value: number; max: number };
  stats?: CharacterStat[];
  /** player name (small footer) */
  player?: ReactNode;
  style?: CSSProperties;
}

/**
 * CharacterCard — a party-member hero card. Portrait crest (image or elemental
 * placeholder), name + class/role, level, an XP meter, and up to four stats.
 * The collectible centerpiece of the system.
 */
export function CharacterCard({
  name,
  title,
  element = "tide",
  level,
  portrait,
  xp,
  stats = [],
  player,
  className = "",
  style = {},
  ...rest
}: CharacterCardProps) {
  return (
    <Card
      variant="magical"
      element={element}
      interactive
      padding="none"
      className={`ac-character-card ${className}`}
      style={{ width: 280, ...style }}
      {...rest}
    >
      {/* Portrait crest */}
      <div
        style={{
          position: "relative",
          height: 168,
          overflow: "hidden",
          background: portrait
            ? `center/cover no-repeat url(${portrait})`
            : `radial-gradient(120% 90% at 50% 0%, var(--el-${element}-soft) 0%, var(--color-deep) 70%)`,
        }}
      >
        {!portrait && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ElementSigil element={element} size={84} glow tone="soft" />
          </div>
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, transparent 45%, var(--surface-card-raised) 100%)",
          }}
        />
        {level != null && (
          <div
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "5px 11px",
              borderRadius: "var(--radius-pill)",
              background: "var(--surface-glass)",
              border: `1px solid var(--el-${element}-border)`,
              backdropFilter: "blur(6px)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "var(--text-2xs)",
                letterSpacing: "var(--tracking-caps)",
                color: "var(--text-faint)",
                lineHeight: 1,
              }}
            >
              LV
            </span>
            <span
              style={{
                fontFamily: "var(--font-numeric)",
                fontWeight: 800,
                fontSize: "var(--text-lg)",
                color: `var(--el-${element}-text)`,
                lineHeight: 1.1,
              }}
            >
              {level}
            </span>
          </div>
        )}
        <div style={{ position: "absolute", left: 14, bottom: 12 }}>
          <ElementBadge element={element} size="sm" />
        </div>
      </div>

      {/* Identity */}
      <div style={{ padding: "var(--space-5)" }}>
        <Card.Title style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)" }}>
          {name}
        </Card.Title>
        {title && (
          <p
            style={{
              margin: "3px 0 0",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
              color: "var(--text-muted)",
              letterSpacing: "var(--tracking-wide)",
            }}
          >
            {title}
          </p>
        )}

        {xp && (
          <div style={{ marginTop: 14 }}>
            <ProgressBar
              value={xp.value}
              max={xp.max}
              element={element}
              label="Experience"
              showValue
              glow
              size="sm"
            />
          </div>
        )}

        {stats.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${Math.min(stats.length, 4)}, 1fr)`,
              gap: 8,
              marginTop: 16,
            }}
          >
            {stats.slice(0, 4).map((s, i) => (
              <StatChip
                key={i}
                label={s.label}
                value={s.value}
                sub={s.sub}
                element={s.element || element}
                align="center"
                size="sm"
              />
            ))}
          </div>
        )}

        {player && (
          <div
            style={{
              marginTop: 14,
              paddingTop: 12,
              borderTop: "1px solid var(--border-subtle)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Card.Label>Played by</Card.Label>
            <span
              style={{
                fontFamily: "var(--font-script)",
                fontSize: "var(--text-lg)",
                color: "var(--text-muted)",
                lineHeight: 1,
              }}
            >
              {player}
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
