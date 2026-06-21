import type { HTMLAttributes, CSSProperties, ReactNode } from "react";
import type { ElementName } from "../../lib/types";
import { Card } from "./Card";
import { Badge, type BadgeTone } from "../core/Badge";
import { ProgressBar } from "../core/ProgressBar";
import { ElementSigil } from "../elemental/ElementSigil";

export type QuestStatus = "active" | "completed" | "failed" | "locked";

const STATUS: Record<QuestStatus, { tone: BadgeTone; label: string }> = {
  active: { tone: "gold", label: "Active" },
  completed: { tone: "success", label: "Completed" },
  failed: { tone: "danger", label: "Failed" },
  locked: { tone: "neutral", label: "Locked" },
};

export interface QuestCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "style" | "title"> {
  title: ReactNode;
  element?: ElementName;
  status?: QuestStatus;
  giver?: ReactNode;
  location?: ReactNode;
  objective?: ReactNode;
  /** { value, max } → renders meter */
  progress?: { value: number; max: number };
  reward?: ReactNode;
  interactive?: boolean;
  style?: CSSProperties;
}

function Meta({ label, value }: { label: ReactNode; value: ReactNode }) {
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", gap: 1 }}>
      <span
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "var(--text-2xs)",
          letterSpacing: "var(--tracking-caps)",
          textTransform: "uppercase",
          color: "var(--text-faint)",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "var(--text-sm)",
          color: "var(--text-muted)",
        }}
      >
        {value}
      </span>
    </span>
  );
}

/**
 * QuestCard — a single quest in the log. Element-typed, with status, giver,
 * location, current objective, and an optional objective-progress meter.
 */
export function QuestCard({
  title,
  element = "arcane",
  status = "active",
  giver,
  location,
  objective,
  progress,
  reward,
  interactive = true,
  className = "",
  style = {},
  ...rest
}: QuestCardProps) {
  const st = STATUS[status] || STATUS.active;
  const dim = status === "completed" || status === "locked";
  return (
    <Card
      variant="raised"
      element={element}
      interactive={interactive}
      className={`ac-quest-card ${className}`}
      style={{ opacity: dim ? 0.82 : 1, ...style }}
      padding="md"
      {...rest}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <ElementSigil element={element} size={40} glow ring />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 10,
              alignItems: "flex-start",
            }}
          >
            <Card.Title
              style={{
                fontSize: "var(--text-md)",
                textDecoration: status === "failed" ? "line-through" : "none",
              }}
            >
              {title}
            </Card.Title>
            <Badge
              tone={st.tone}
              variant={status === "active" ? "solid" : "soft"}
              size="sm"
              dot={status === "active"}
            >
              {st.label}
            </Badge>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 6 }}>
            {giver && <Meta label="Given by" value={giver} />}
            {location && <Meta label="Location" value={location} />}
          </div>
        </div>
      </div>

      {objective && (
        <div
          style={{
            marginTop: 14,
            padding: "10px 12px",
            background: "var(--color-deep)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <Card.Label style={{ color: `var(--el-${element}-text)` }}>Current Objective</Card.Label>
          <p
            style={{
              margin: "5px 0 0",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
              color: "var(--text-body)",
              lineHeight: "var(--leading-normal)",
            }}
          >
            {objective}
          </p>
        </div>
      )}

      {progress && (
        <div style={{ marginTop: 14 }}>
          <ProgressBar
            value={progress.value}
            max={progress.max}
            element={element}
            label="Objectives"
            showValue
            glow
          />
        </div>
      )}

      {reward && (
        <div
          style={{
            marginTop: 14,
            display: "flex",
            alignItems: "center",
            gap: 8,
            paddingTop: 12,
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <Card.Label>Reward</Card.Label>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
              color: "var(--color-gold-bright)",
              fontWeight: 600,
            }}
          >
            {reward}
          </span>
        </div>
      )}
    </Card>
  );
}
