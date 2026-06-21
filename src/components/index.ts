/**
 * Arcane Codex — component library barrel.
 * Reusable primitives + content cards, all driven by the CSS token layer.
 */

// Core
export { Button } from "./core/Button";
export type { ButtonProps, ButtonVariant, ButtonSize } from "./core/Button";
export { Badge } from "./core/Badge";
export type { BadgeProps, BadgeTone, BadgeVariant, BadgeSize } from "./core/Badge";
export { StatChip } from "./core/StatChip";
export type { StatChipProps, StatChipSize } from "./core/StatChip";
export { ProgressBar } from "./core/ProgressBar";
export type { ProgressBarProps, ProgressTone, ProgressSize } from "./core/ProgressBar";

// Elemental
export { ElementSigil } from "./elemental/ElementSigil";
export type { ElementSigilProps } from "./elemental/ElementSigil";
export { ElementBadge } from "./elemental/ElementBadge";
export type { ElementBadgeProps } from "./elemental/ElementBadge";
export { RarityBadge } from "./elemental/RarityBadge";
export type { RarityBadgeProps } from "./elemental/RarityBadge";

// Cards
export { Card } from "./cards/Card";
export type { CardProps, CardVariant, CardPadding } from "./cards/Card";
export { QuestCard } from "./cards/QuestCard";
export type { QuestCardProps, QuestStatus } from "./cards/QuestCard";
export { CharacterCard } from "./cards/CharacterCard";
export type { CharacterCardProps, CharacterStat } from "./cards/CharacterCard";
export { NpcCard } from "./cards/NpcCard";
export type { NpcCardProps, NpcStatus } from "./cards/NpcCard";
export { LocationCard } from "./cards/LocationCard";
export type { LocationCardProps } from "./cards/LocationCard";
export { ItemCard } from "./cards/ItemCard";
export type { ItemCardProps } from "./cards/ItemCard";
export { TimelineEvent } from "./cards/TimelineEvent";
export type { TimelineEventProps } from "./cards/TimelineEvent";
export { RelationshipMeter } from "./cards/RelationshipMeter";
export type { RelationshipMeterProps } from "./cards/RelationshipMeter";

// Shared types
export type { ElementName, Rarity } from "../lib/types";
export { ELEMENTS, RARITIES } from "../lib/types";
