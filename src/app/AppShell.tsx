import { useState, type ReactNode } from "react";
import { ElementSigil, type ElementName } from "../components";

export type ScreenId = "dashboard" | "recap" | "characters" | "quests" | "npcs" | "world";

interface NavEntry {
  id: ScreenId;
  label: string;
  icon: ElementName;
}

export const NAV: NavEntry[] = [
  { id: "dashboard", label: "Campaign", icon: "arcane" },
  { id: "recap", label: "Session Recap", icon: "storm" },
  { id: "characters", label: "The Party", icon: "tide" },
  { id: "quests", label: "Quest Log", icon: "flame" },
  { id: "npcs", label: "NPC Archive", icon: "shadow" },
  { id: "world", label: "World Codex", icon: "stone" },
];

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "0 4px" }}>
      <span
        style={{
          color: "var(--color-gold)",
          filter: "drop-shadow(0 0 8px var(--glow-gold))",
          display: "inline-flex",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
            <path d="M12 2.5 14 10l7.5 2-7.5 2L12 21.5 10 14 2.5 12 10 10 12 2.5Z" />
            <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
          </g>
        </svg>
      </span>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: 17,
            letterSpacing: "0.06em",
            color: "var(--color-gold-bright)",
          }}
        >
          ARCANE CODEX
        </span>
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: 9.5,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "var(--text-faint)",
            marginTop: 3,
          }}
        >
          Tides of Saltmere
        </span>
      </div>
    </div>
  );
}

function NavItem({
  item,
  active,
  onClick,
}: {
  item: NavEntry;
  active: boolean;
  onClick: () => void;
}) {
  const [hover, setHover] = useState(false);
  const on = active || hover;
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        width: "100%",
        textAlign: "left",
        padding: "10px 12px",
        borderRadius: "var(--radius-sm)",
        cursor: "pointer",
        background: active
          ? "var(--surface-selected)"
          : hover
            ? "var(--surface-hover)"
            : "transparent",
        border: active ? "1px solid var(--border-gold)" : "1px solid transparent",
        color: active ? "var(--color-gold-bright)" : "var(--text-muted)",
        fontFamily: "var(--font-heading)",
        fontSize: "var(--text-sm)",
        fontWeight: 600,
        letterSpacing: "var(--tracking-wide)",
        transition: "all var(--dur-fast) var(--ease-out)",
      }}
    >
      <ElementSigil element={item.icon} size={22} tone={on ? "main" : "soft"} glow={active} />
      {item.label}
    </button>
  );
}

export interface AppShellProps {
  active: ScreenId;
  onNav: (id: ScreenId) => void;
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  headerExtra?: ReactNode;
}

export function AppShell({ active, onNav, title, subtitle, children, headerExtra }: AppShellProps) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-page)" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: 248,
          flex: "none",
          background: "var(--bg-rail)",
          borderRight: "1px solid var(--border-subtle)",
          display: "flex",
          flexDirection: "column",
          gap: 22,
          padding: "22px 16px",
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        <Logo />
        <div style={{ height: 1, background: "var(--border-subtle)" }} />
        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {NAV.map((n) => (
            <NavItem key={n.id} item={n} active={active === n.id} onClick={() => onNav(n.id)} />
          ))}
        </nav>
        <div
          style={{
            marginTop: "auto",
            padding: "12px",
            borderRadius: "var(--radius-md)",
            background: "var(--color-deep)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: 10,
              letterSpacing: "var(--tracking-caps)",
              textTransform: "uppercase",
              color: "var(--text-faint)",
            }}
          >
            Session
          </div>
          <div
            style={{
              fontFamily: "var(--font-numeric)",
              fontWeight: 800,
              fontSize: 22,
              color: "var(--color-gold-bright)",
            }}
          >
            No. 04
          </div>
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 11,
              color: "var(--text-muted)",
              marginTop: 2,
            }}
          >
            The Drowned Bell
          </div>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            padding: "18px 32px",
            background: "var(--surface-glass)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 900,
                fontSize: "var(--text-2xl)",
                letterSpacing: "0.04em",
                color: "var(--text-heading)",
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                style={{
                  margin: "3px 0 0",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-sm)",
                  color: "var(--text-muted)",
                }}
              >
                {subtitle}
              </p>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {headerExtra}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "6px 6px 6px 14px",
                borderRadius: "var(--radius-pill)",
                background: "var(--color-deep)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: 12,
                  letterSpacing: "0.08em",
                  color: "var(--text-muted)",
                }}
              >
                Dungeon Master
              </span>
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: "linear-gradient(150deg, var(--el-storm), var(--el-arcane))",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-display)",
                  fontWeight: 900,
                  fontSize: 13,
                  color: "#10142A",
                }}
              >
                K
              </span>
            </div>
          </div>
        </header>
        <main
          style={{
            flex: 1,
            padding: "28px 32px 48px",
            maxWidth: 1320,
            width: "100%",
            margin: "0 auto",
            boxSizing: "border-box",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
