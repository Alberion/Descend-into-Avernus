import type { HTMLAttributes, CSSProperties, ReactNode } from "react";
import type { ElementName } from "../../lib/types";
import { ElementSigil } from "../elemental/ElementSigil";
import { Badge } from "../core/Badge";

export interface TimelineEventProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "style" | "title"> {
  /** e.g. "Session 4 · Nightfall" */
  time?: ReactNode;
  title?: ReactNode;
  summary?: ReactNode;
  element?: ElementName;
  /** optional small tag: "Combat", "Decision", "Discovery"… */
  kind?: ReactNode;
  /** hide the trailing connector */
  last?: boolean;
  cliffhanger?: boolean;
  style?: CSSProperties;
}

/**
 * TimelineEvent — one node in a session/campaign timeline. A connector rail
 * with an element sigil node, a timestamp, title, and summary. Mark
 * `cliffhanger` for the climactic final beat.
 */
export function TimelineEvent({
  time,
  title,
  summary,
  element = "arcane",
  kind,
  last = false,
  cliffhanger = false,
  className = "",
  style = {},
  ...rest
}: TimelineEventProps) {
  const accent = cliffhanger ? "var(--el-blood)" : `var(--el-${element})`;
  return (
    <div
      className={`ac-timeline-event ${className}`}
      style={{ display: "flex", gap: 16, ...style }}
      {...rest}
    >
      {/* Rail */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: "none" }}>
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "var(--color-deep)",
            border: `1.5px solid ${cliffhanger ? "var(--el-blood-border)" : `var(--el-${element}-border)`}`,
            boxShadow: `0 0 16px ${cliffhanger ? "var(--el-blood-glow)" : `var(--el-${element}-glow)`}`,
          }}
        >
          <ElementSigil element={cliffhanger ? "blood" : element} size={24} />
        </div>
        {!last && (
          <span
            aria-hidden="true"
            style={{
              flex: 1,
              width: 2,
              minHeight: 28,
              marginTop: 4,
              background: "linear-gradient(180deg, var(--border-default), transparent)",
            }}
          />
        )}
      </div>

      {/* Body */}
      <div style={{ paddingBottom: last ? 0 : 22, flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {time && (
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "var(--text-2xs)",
                letterSpacing: "var(--tracking-caps)",
                textTransform: "uppercase",
                color: accent,
              }}
            >
              {time}
            </span>
          )}
          {kind && (
            <Badge tone="neutral" size="sm" variant="outline">
              {kind}
            </Badge>
          )}
          {cliffhanger && (
            <Badge tone="danger" size="sm" variant="solid">
              Cliffhanger
            </Badge>
          )}
        </div>
        <h4
          style={{
            margin: "5px 0 0",
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "var(--text-md)",
            color: "var(--text-heading)",
            letterSpacing: "var(--tracking-wide)",
          }}
        >
          {title}
        </h4>
        {summary && (
          <p
            style={{
              margin: "5px 0 0",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
              color: "var(--text-muted)",
              lineHeight: "var(--leading-normal)",
            }}
          >
            {summary}
          </p>
        )}
      </div>
    </div>
  );
}
