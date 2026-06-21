import type { HTMLAttributes, CSSProperties } from "react";
import type { ElementName } from "../../lib/types";
import { ElementSigil } from "./ElementSigil";

export type ElementBadgeVariant = "soft" | "outline" | "solid";
export type ElementBadgeSize = "sm" | "md";

export interface ElementBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "style"> {
  element?: ElementName;
  label?: string;
  variant?: ElementBadgeVariant;
  size?: ElementBadgeSize;
  showSigil?: boolean;
  style?: CSSProperties;
}

/**
 * ElementBadge — a labeled element chip (sigil + name) used for class/role,
 * faction, quest-type, and recap-category tagging. Two visual weights.
 */
export function ElementBadge({
  element = "arcane",
  label,
  variant = "soft",
  size = "md",
  showSigil = true,
  className = "",
  style = {},
  ...rest
}: ElementBadgeProps) {
  const text = label != null ? label : element.charAt(0).toUpperCase() + element.slice(1);
  const dims =
    size === "sm"
      ? { padding: "3px 9px 3px 6px", fontSize: "var(--text-2xs)", gap: 5, sigil: 15 }
      : { padding: "5px 12px 5px 8px", fontSize: "var(--text-xs)", gap: 7, sigil: 19 };

  const main = `var(--el-${element})`;
  const soft = `var(--el-${element}-soft)`;
  const border = `var(--el-${element}-border)`;
  const safe = `var(--el-${element}-text)`;

  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: dims.gap,
    padding: dims.padding,
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-heading)",
    fontWeight: 600,
    fontSize: dims.fontSize,
    letterSpacing: "var(--tracking-caps)",
    textTransform: "uppercase",
    lineHeight: 1,
    whiteSpace: "nowrap",
    transition: "all var(--dur-fast) var(--ease-out)",
  };
  const skins: Record<ElementBadgeVariant, CSSProperties> = {
    soft: { background: soft, color: safe, border: `1px solid ${border}` },
    outline: { background: "transparent", color: safe, border: `1px solid ${border}` },
    solid: {
      background: main,
      color: "#10142A",
      border: `1px solid ${main}`,
      boxShadow: `0 0 14px var(--el-${element}-glow)`,
    },
  };

  return (
    <span
      className={`ac-element-badge ${className}`}
      style={{ ...base, ...skins[variant], ...style }}
      {...rest}
    >
      {showSigil && (
        <ElementSigil
          element={element}
          size={dims.sigil}
          tone="main"
          style={variant === "solid" ? { color: "#10142A" } : undefined}
        />
      )}
      {text}
    </span>
  );
}
