import type { HTMLAttributes, CSSProperties, ReactNode } from "react";
import type { ElementName } from "../../lib/types";
import { Card } from "./Card";
import { Badge, type BadgeTone } from "../core/Badge";
import { ElementSigil } from "../elemental/ElementSigil";
import { RelationshipMeter } from "./RelationshipMeter";

export type NpcStatus = "alive" | "wounded" | "missing" | "dead" | "unknown";

export interface NpcCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "style" | "role"> {
  name: ReactNode;
  role?: ReactNode;
  faction?: ReactNode;
  element?: ElementName;
  /** image url; falls back to elemental crest */
  avatar?: string;
  /** -100..100 → meter */
  relationship?: number;
  status?: NpcStatus;
  /** "what the party knows" / last interaction */
  note?: ReactNode;
  firstMet?: ReactNode;
  style?: CSSProperties;
}

/**
 * NpcCard — an archive entry for a non-player character. Avatar crest, name,
 * role/faction, a relationship meter, and a short "what the party knows" line.
 */
export function NpcCard({
  name,
  role,
  faction,
  element = "shadow",
  avatar,
  relationship,
  status = "alive",
  note,
  firstMet,
  className = "",
  style = {},
  ...rest
}: NpcCardProps) {
  const statusTone: BadgeTone =
    ({ alive: "success", wounded: "warning", missing: "neutral", dead: "danger", unknown: "arcane" } as const)[
      status
    ] || "neutral";
  return (
    <Card
      variant="raised"
      element={element}
      interactive
      padding="md"
      className={`ac-npc-card ${className}`}
      style={style}
      {...rest}
    >
      <div style={{ display: "flex", gap: 14 }}>
        <div
          style={{
            position: "relative",
            width: 64,
            height: 64,
            flex: "none",
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
            background: avatar
              ? `center/cover no-repeat url(${avatar})`
              : `radial-gradient(100% 100% at 50% 0%, var(--el-${element}-soft), var(--color-deep))`,
            border: `1px solid var(--el-${element}-border)`,
          }}
        >
          {!avatar && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ElementSigil element={element} size={36} tone="soft" />
            </div>
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 8,
              alignItems: "flex-start",
            }}
          >
            <Card.Title style={{ fontSize: "var(--text-md)" }}>{name}</Card.Title>
            <Badge tone={statusTone} size="sm" dot>
              {status}
            </Badge>
          </div>
          {role && (
            <p
              style={{
                margin: "3px 0 0",
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-sm)",
                color: "var(--text-muted)",
              }}
            >
              {role}
            </p>
          )}
          <div
            style={{
              display: "flex",
              gap: 8,
              marginTop: 8,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            {faction && (
              <Badge tone="neutral" size="sm" variant="outline">
                {faction}
              </Badge>
            )}
            {firstMet && (
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-2xs)",
                  color: "var(--text-faint)",
                }}
              >
                Met · {firstMet}
              </span>
            )}
          </div>
        </div>
      </div>

      {relationship != null && (
        <div style={{ marginTop: 14 }}>
          <RelationshipMeter value={relationship} />
        </div>
      )}

      {note && (
        <p
          style={{
            margin: "12px 0 0",
            fontFamily: "var(--font-serif)",
            fontSize: "var(--text-sm)",
            fontStyle: "italic",
            color: "var(--text-muted)",
            lineHeight: "var(--leading-relaxed)",
          }}
        >
          “{note}”
        </p>
      )}
    </Card>
  );
}
