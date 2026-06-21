import type { HTMLAttributes, CSSProperties } from "react";
import type { ElementName } from "../../lib/types";

/**
 * ElementSigil — the signature iconography of Arcane Codex.
 * A minimal, slightly-carved emblem for each of the ten elements, rendered
 * inside an optional soft circular glow keyed to the element color.
 */

const COLOR: Record<ElementName, string> = {
  flame: "var(--el-flame)",
  storm: "var(--el-storm)",
  stone: "var(--el-stone)",
  tide: "var(--el-tide)",
  frost: "var(--el-frost)",
  shadow: "var(--el-shadow)",
  light: "var(--el-light)",
  nature: "var(--el-nature)",
  arcane: "var(--el-arcane)",
  blood: "var(--el-blood)",
};
const GLOW: Record<ElementName, string> = {
  flame: "var(--el-flame-glow)",
  storm: "var(--el-storm-glow)",
  stone: "var(--el-stone-glow)",
  tide: "var(--el-tide-glow)",
  frost: "var(--el-frost-glow)",
  shadow: "var(--el-shadow-glow)",
  light: "var(--el-light-glow)",
  nature: "var(--el-nature-glow)",
  arcane: "var(--el-arcane-glow)",
  blood: "var(--el-blood-glow)",
};
const SOFT: Record<ElementName, string> = {
  flame: "var(--el-flame-text)",
  storm: "var(--el-storm-text)",
  stone: "var(--el-stone-text)",
  tide: "var(--el-tide-text)",
  frost: "var(--el-frost-text)",
  shadow: "var(--el-shadow-text)",
  light: "var(--el-light-text)",
  nature: "var(--el-nature-text)",
  arcane: "var(--el-arcane-text)",
  blood: "var(--el-blood-text)",
};

/* Minimal geometric glyphs. Each draws on a 24x24 grid with currentColor. */
function Glyph({ element }: { element: ElementName }) {
  const s = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (element) {
    case "flame": // teardrop flame with inner ember
      return (
        <g {...s}>
          <path d="M12 3c3 4 5 6.5 5 10a5 5 0 0 1-10 0c0-1.8.8-3.2 2-4.5.6 1.3 1.6 2 3 2-1.2-2.2-1-4.5 0-7.5Z" />
          <circle cx="12" cy="14.5" r="1.4" fill="currentColor" stroke="none" />
        </g>
      );
    case "storm": // lightning bolt in a ring
      return (
        <g {...s}>
          <circle cx="12" cy="12" r="9" opacity="0.5" />
          <path d="M13 5 8 13h3.2L11 19l5-8h-3.2L13 5Z" fill="currentColor" stroke="none" />
        </g>
      );
    case "stone": // faceted shard / mountain
      return (
        <g {...s}>
          <path d="M12 3 5 10l7 11 7-11-7-7Z" />
          <path d="M5 10h14M12 3v18" opacity="0.6" />
        </g>
      );
    case "tide": // cresting wave swirl
      return (
        <g {...s}>
          <path d="M4 13c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3" />
          <path d="M4 17c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3" opacity="0.55" />
          <circle cx="16" cy="7.5" r="2" />
        </g>
      );
    case "frost": // six-point snow rune
      return (
        <g {...s}>
          <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5 4.2 16.5" />
          <path d="M12 6.5 10 5m2 1.5L14 5M12 17.5 10 19m2-1.5L14 19" />
        </g>
      );
    case "shadow": // crescent over a downturned spark
      return (
        <g {...s}>
          <path d="M16.5 4.5A8 8 0 1 0 19 14a6.2 6.2 0 0 1-2.5-9.5Z" />
          <circle cx="9.5" cy="11" r="1.1" fill="currentColor" stroke="none" />
        </g>
      );
    case "light": // radiant star burst
      return (
        <g {...s}>
          <path
            d="M12 2.5 13.4 9.5 20 11l-6.6 1.5L12 21l-1.4-8.5L4 11l6.6-1.5L12 2.5Z"
            fill="currentColor"
            stroke="none"
            opacity="0.9"
          />
        </g>
      );
    case "nature": // sprouting leaf
      return (
        <g {...s}>
          <path d="M12 21V9" />
          <path d="M12 13c-3 0-5-2-5-5 3 0 5 2 5 5Z" fill="currentColor" stroke="none" opacity="0.85" />
          <path d="M12 11c3 0 5-2 5-5-3 0-5 2-5 5Z" fill="currentColor" stroke="none" opacity="0.85" />
        </g>
      );
    case "arcane": // four-point compass star (the system mark)
      return (
        <g {...s}>
          <path d="M12 2.5 14 10l7.5 2-7.5 2L12 21.5 10 14 2.5 12 10 10 12 2.5Z" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
        </g>
      );
    case "blood": // crossed blades
      return (
        <g {...s}>
          <path d="M5 5l9 9M19 5l-9 9" />
          <path d="M14 14l3 3M10 14l-3 3" />
          <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
        </g>
      );
    default:
      return <circle cx="12" cy="12" r="7" {...s} />;
  }
}

export interface ElementSigilProps extends Omit<HTMLAttributes<HTMLSpanElement>, "style"> {
  element?: ElementName;
  size?: number;
  tone?: "main" | "soft";
  /** Soft circular halo behind the glyph. */
  glow?: boolean;
  /** Thin element-colored ring around the sigil. */
  ring?: boolean;
  style?: CSSProperties;
}

export function ElementSigil({
  element = "arcane",
  size = 28,
  tone = "main",
  glow = false,
  ring = false,
  className = "",
  style = {},
  ...rest
}: ElementSigilProps) {
  const color = tone === "soft" ? SOFT[element] : COLOR[element];
  const wrap: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: size,
    height: size,
    color,
    borderRadius: "50%",
    ...(ring ? { boxShadow: `inset 0 0 0 1.5px ${GLOW[element]}` } : {}),
    ...(glow
      ? {
          background: `radial-gradient(circle at 50% 50%, ${GLOW[element]} 0%, transparent 68%)`,
          filter: `drop-shadow(0 0 6px ${GLOW[element]})`,
        }
      : {}),
    ...style,
  };
  return (
    <span className={`ac-element-sigil ${className}`} style={wrap} data-element={element} {...rest}>
      <svg viewBox="0 0 24 24" width={size * 0.66} height={size * 0.66} aria-hidden="true">
        <Glyph element={element} />
      </svg>
    </span>
  );
}
