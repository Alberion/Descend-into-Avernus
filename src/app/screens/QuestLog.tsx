import { useState } from "react";
import { QuestCard, Badge, Button, ElementSigil, type ElementName } from "../../components";
import { QUESTS } from "../data/campaign";

interface Filter {
  id: "all" | ElementName;
  label: string;
  icon: ElementName;
}

const FILTERS: Filter[] = [
  { id: "all", label: "All", icon: "arcane" },
  { id: "tide", label: "Tide", icon: "tide" },
  { id: "flame", label: "Flame", icon: "flame" },
  { id: "shadow", label: "Shadow", icon: "shadow" },
  { id: "stone", label: "Stone", icon: "stone" },
];

export function QuestLog() {
  const [filter, setFilter] = useState<Filter["id"]>("all");
  const shown = QUESTS.filter((q) => filter === "all" || q.element === filter);
  const active = shown.filter((q) => q.status === "active");
  const closed = shown.filter((q) => q.status !== "active");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Filter tabs */}
      <div
        style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {FILTERS.map((f) => {
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 16px 8px 10px",
                  borderRadius: "var(--radius-pill)",
                  cursor: "pointer",
                  background: on ? "var(--surface-selected)" : "var(--color-deep)",
                  border: on ? "1px solid var(--border-gold)" : "1px solid var(--border-subtle)",
                  color: on ? "var(--color-gold-bright)" : "var(--text-muted)",
                  fontFamily: "var(--font-heading)",
                  fontSize: "var(--text-sm)",
                  fontWeight: 600,
                  letterSpacing: "var(--tracking-wide)",
                  transition: "all var(--dur-fast) var(--ease-out)",
                }}
              >
                <ElementSigil element={f.icon} size={20} tone={on ? "main" : "soft"} glow={on} />
                {f.label}
              </button>
            );
          })}
        </div>
        <Button size="sm">+ New Quest</Button>
      </div>

      {/* Active */}
      <section>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "0 0 14px" }}>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-heading)",
              fontWeight: 600,
              fontSize: "var(--text-md)",
              letterSpacing: "var(--tracking-wide)",
              color: "var(--text-heading)",
            }}
          >
            Active
          </h2>
          <Badge tone="gold" size="sm">
            {active.length}
          </Badge>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: 18,
          }}
        >
          {active.map((q, i) => (
            <QuestCard key={i} {...q} />
          ))}
        </div>
      </section>

      {/* Closed */}
      {closed.length > 0 && (
        <section>
          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0 14px" }}>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                fontSize: "var(--text-md)",
                letterSpacing: "var(--tracking-wide)",
                color: "var(--text-muted)",
              }}
            >
              Resolved
            </h2>
            <Badge tone="neutral" size="sm">
              {closed.length}
            </Badge>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
              gap: 18,
            }}
          >
            {closed.map((q, i) => (
              <QuestCard key={i} {...q} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
