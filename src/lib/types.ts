import type { CSSProperties } from "react";

/** The ten elemental themes that drive Arcane Codex's visual layer. */
export type ElementName =
  | "flame"
  | "storm"
  | "stone"
  | "tide"
  | "frost"
  | "shadow"
  | "light"
  | "nature"
  | "arcane"
  | "blood";

export const ELEMENTS: ElementName[] = [
  "flame",
  "storm",
  "stone",
  "tide",
  "frost",
  "shadow",
  "light",
  "nature",
  "arcane",
  "blood",
];

/** Item / reward tiers. */
export type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export const RARITIES: Rarity[] = ["common", "uncommon", "rare", "epic", "legendary"];

/**
 * Inline style that also permits CSS custom properties (`--foo`). React's
 * CSSProperties does not always allow arbitrary custom props, so components
 * that set them inline use this widened type.
 */
export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;
