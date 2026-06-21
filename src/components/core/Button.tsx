import type { ButtonHTMLAttributes, CSSProperties, ReactNode, MouseEvent } from "react";
import type { CSSVars, ElementName } from "../../lib/types";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Optional element name → themes the button. */
  element?: ElementName;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  block?: boolean;
  style?: CSSProperties;
  children?: ReactNode;
}

/**
 * Button — primary action control. Gold "arcane" primary, arcane-blue
 * secondary, ghost, and a danger variant. Soft glow on hover.
 */
export function Button({
  variant = "primary",
  size = "md",
  element,
  iconLeft,
  iconRight,
  block = false,
  disabled = false,
  className = "",
  style = {},
  children,
  ...rest
}: ButtonProps) {
  const sizes: Record<ButtonSize, CSSProperties> = {
    sm: { padding: "7px 14px", fontSize: "var(--text-xs)" },
    md: { padding: "10px 20px", fontSize: "var(--text-sm)" },
    lg: { padding: "13px 28px", fontSize: "var(--text-base)" },
  };
  const elMain = element ? `var(--el-${element})` : null;
  const elGlow = element ? `var(--el-${element}-glow)` : null;

  const base: CSSProperties = {
    display: block ? "flex" : "inline-flex",
    width: block ? "100%" : undefined,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontFamily: "var(--font-heading)",
    fontWeight: 600,
    letterSpacing: "var(--tracking-wide)",
    textTransform: "uppercase",
    borderRadius: "var(--radius-sm)",
    cursor: disabled ? "not-allowed" : "pointer",
    border: "1px solid transparent",
    lineHeight: 1,
    whiteSpace: "nowrap",
    transition:
      "transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out), background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)",
    opacity: disabled ? 0.5 : 1,
    ...sizes[size],
  };

  const skins: Record<ButtonVariant, CSSVars> = {
    primary: {
      background:
        elMain || "linear-gradient(180deg, var(--color-gold-bright), var(--color-gold))",
      color: "var(--text-on-gold)",
      borderColor: elMain || "var(--color-gold)",
      boxShadow: "0 0 0 transparent",
      "--hover-glow": elGlow || "var(--glow-gold)",
    },
    secondary: {
      background: "var(--el-arcane-soft)",
      color: "var(--color-arcane-bright)",
      borderColor: "var(--border-arcane)",
      "--hover-glow": "var(--glow-arcane)",
    },
    ghost: {
      background: "transparent",
      color: "var(--text-muted)",
      borderColor: "var(--border-default)",
      "--hover-glow": "transparent",
    },
    danger: {
      background: "var(--el-blood-soft)",
      color: "var(--el-blood-text)",
      borderColor: "var(--el-blood-border)",
      "--hover-glow": "var(--el-blood-glow)",
    },
  };

  const onEnter = (e: MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    e.currentTarget.style.transform = "translateY(-1px)";
    const g = skins[variant]["--hover-glow"] as string;
    if (g && g !== "transparent") e.currentTarget.style.boxShadow = `0 0 18px ${g}`;
    if (variant === "ghost") {
      e.currentTarget.style.borderColor = "var(--border-gold)";
      e.currentTarget.style.color = "var(--color-gold-bright)";
    }
  };
  const onLeave = (e: MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 0 0 transparent";
    if (variant === "ghost") {
      e.currentTarget.style.borderColor = "var(--border-default)";
      e.currentTarget.style.color = "var(--text-muted)";
    }
  };

  return (
    <button
      className={`ac-button ${className}`}
      disabled={disabled}
      style={{ ...base, ...skins[variant], ...style }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
