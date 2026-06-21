import type { ReactNode } from "react";

/**
 * SectionHeading — the gilded tick + small-caps title used to head every
 * content section across the app. Optional trailing action slot.
 */
export function SectionHeading({
  children,
  action,
  size = "lg",
}: {
  children: ReactNode;
  action?: ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        margin: "0 0 16px",
      }}
    >
      <h2
        style={{
          margin: 0,
          fontFamily: "var(--font-heading)",
          fontWeight: 600,
          fontSize: size === "lg" ? "var(--text-lg)" : "var(--text-md)",
          letterSpacing: "var(--tracking-wide)",
          color: "var(--text-heading)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            width: 18,
            height: 2,
            background: "var(--color-gold)",
            boxShadow: "0 0 8px var(--glow-gold)",
          }}
        />
        {children}
      </h2>
      {action}
    </div>
  );
}
