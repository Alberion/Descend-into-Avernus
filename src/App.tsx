import { useState, type ReactNode } from "react";
import { Badge } from "./components";
import { AppShell, type ScreenId } from "./app/AppShell";
import { Dashboard } from "./app/screens/Dashboard";
import { SessionRecap } from "./app/screens/SessionRecap";
import { CharacterProfile } from "./app/screens/CharacterProfile";
import { QuestLog } from "./app/screens/QuestLog";
import { NpcArchive } from "./app/screens/NpcArchive";
import { WorldCodex } from "./app/screens/WorldCodex";

interface ScreenDef {
  title: string;
  subtitle: string;
  render: () => ReactNode;
}

const SCREENS: Record<ScreenId, ScreenDef> = {
  dashboard: {
    title: "Campaign Archive",
    subtitle: "Tides of Saltmere · Session 4",
    render: () => <Dashboard />,
  },
  recap: {
    title: "Session Recap",
    subtitle: "No. 04 — The Drowned Bell",
    render: () => <SessionRecap />,
  },
  characters: {
    title: "Maelis Vorn",
    subtitle: "The Party · Tidecaller",
    render: () => <CharacterProfile />,
  },
  quests: {
    title: "Quest Log",
    subtitle: "5 threads across the campaign",
    render: () => <QuestLog />,
  },
  npcs: {
    title: "NPC Archive",
    subtitle: "Everyone the party has met",
    render: () => <NpcArchive />,
  },
  world: {
    title: "World Codex",
    subtitle: "Locations & lore of the Drowned Coast",
    render: () => <WorldCodex />,
  },
};

export default function App() {
  const [active, setActive] = useState<ScreenId>("dashboard");
  const s = SCREENS[active];
  return (
    <AppShell
      active={active}
      onNav={setActive}
      title={s.title}
      subtitle={s.subtitle}
      headerExtra={
        <Badge tone="arcane" variant="outline" dot>
          Live Session
        </Badge>
      }
    >
      <div className="page-enter" key={active}>
        {s.render()}
      </div>
    </AppShell>
  );
}
