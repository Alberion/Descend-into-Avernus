import type { HTMLAttributes, CSSProperties, ReactNode } from "react";
import type { ElementName, Rarity } from "../../lib/types";
import { Card } from "./Card";
import { RarityBadge } from "../elemental/RarityBadge";
import { ElementSigil } from "../elemental/ElementSigil";

export interface ItemCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "style"> {
  name: ReactNode;
  /** "Tideglass Charm · Wondrous Item" */
  type?: ReactNode;
  rarity?: Rarity;
  /** optional elemental attunement */
  element?: ElementName;
  /** image url; falls back to element/rarity sigil */
  icon?: string;
  /** italic in-world flavor text */
  flavor?: ReactNode;
  /** mechanical effects */
  effects?: string[];
  attuned?: boolean;
  style?: CSSProperties;
}

/**
 * ItemCard — a loot / artifact entry. Rarity-tinted frame and glow, an icon
 * crest, name, type line, flavor text, and an optional stat/effect list.
 */
export function ItemCard({
  name,
  type,
  rarity = "rare",
  element,
  icon,
  flavor,
  effects = [],
  attuned = false,
  className = "",
  style = {},
  ...rest
}: ItemCardProps) {
  const sigilEl: ElementName =
    element || (rarity === "legendary" ? "light" : rarity === "epic" ? "storm" : "arcane");
  return (
    <Card
      variant="magical"
      rarity={rarity}
      interactive
      padding="md"
      className={`ac-item-card ${className}`}
      style={{ width: 280, ...style }}
      {...rest}
    >
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        <div
          style={{
            position: "relative",
            width: 56,
            height: 56,
            flex: "none",
            borderRadius: "var(--radius-md)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: icon
              ? `center/cover no-repeat url(${icon})`
              : `radial-gradient(100% 100% at 50% 0%, color-mix(in srgb, var(--rarity-${rarity}) 22%, transparent), var(--color-deep))`,
            border: `1px solid color-mix(in srgb, var(--rarity-${rarity}) 50%, transparent)`,
            boxShadow: `0 0 16px var(--rarity-${rarity}-glow)`,
          }}
        >
          {!icon && <ElementSigil element={sigilEl} size={34} glow />}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Card.Title style={{ fontSize: "var(--text-md)", color: `var(--rarity-${rarity})` }}>
            {name}
          </Card.Title>
          {type && (
            <p
              style={{
                margin: "3px 0 0",
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-xs)",
                color: "var(--text-faint)",
              }}
            >
              {type}
            </p>
          )}
          <div style={{ display: "flex", gap: 7, marginTop: 8, flexWrap: "wrap" }}>
            <RarityBadge rarity={rarity} size="sm" />
            {attuned && <RarityBadge rarity="uncommon" size="sm" variant="soft" />}
          </div>
        </div>
      </div>

      {flavor && (
        <p
          style={{
            margin: "14px 0 0",
            fontFamily: "var(--font-serif)",
            fontSize: "var(--text-sm)",
            fontStyle: "italic",
            color: "var(--text-muted)",
            lineHeight: "var(--leading-relaxed)",
          }}
        >
          “{flavor}”
        </p>
      )}

      {effects.length > 0 && (
        <ul
          style={{
            margin: "12px 0 0",
            padding: 0,
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          {effects.map((e, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                gap: 8,
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-sm)",
                color: "var(--text-body)",
                lineHeight: "var(--leading-normal)",
              }}
            >
              <span aria-hidden="true" style={{ color: `var(--rarity-${rarity})`, flex: "none", marginTop: 1 }}>
                ◆
              </span>
              <span>{e}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
