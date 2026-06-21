import {
  CharacterCard,
  QuestCard,
  Card,
  TimelineEvent,
  Badge,
  Button,
  ElementBadge,
  StatChip,
} from "../../components";
import { PARTY, QUESTS } from "../data/campaign";
import { SectionHeading } from "./SectionHeading";

export function Dashboard() {
  const activeQuests = QUESTS.filter((q) => q.status === "active");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      {/* Hero strip */}
      <Card
        variant="magical"
        padding="lg"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ maxWidth: 520 }}>
          <ElementBadge element="tide" label="Nautical Arc" variant="soft" />
          <h2
            style={{
              margin: "12px 0 8px",
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              fontSize: "var(--text-3xl)",
              letterSpacing: "0.04em",
              color: "var(--text-heading)",
              lineHeight: 1.1,
            }}
          >
            Tides of Saltmere
          </h2>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-serif)",
              fontSize: "var(--text-md)",
              lineHeight: "var(--leading-relaxed)",
              color: "var(--text-muted)",
            }}
          >
            A debt to the sea comes due beneath the docks. Four sessions in, the party has gathered
            three keys — and one very dangerous enemy.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <Button>Open Last Recap</Button>
            <Button variant="ghost">Campaign Settings</Button>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, max-content)", gap: 12 }}>
          <StatChip label="Sessions" value="4" align="center" />
          <StatChip label="Quests Open" value="5" element="flame" align="center" />
          <StatChip label="NPCs Met" value="17" element="shadow" align="center" />
          <StatChip label="Party Level" value="7" element="light" align="center" />
        </div>
      </Card>

      {/* Party */}
      <section>
        <SectionHeading action={<Button variant="ghost" size="sm">View All</Button>}>
          The Party
        </SectionHeading>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 18,
          }}
        >
          {PARTY.map((p, i) => (
            <CharacterCard key={i} {...p} style={{ width: "100%" }} />
          ))}
        </div>
      </section>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.3fr 1fr",
          gap: 28,
          alignItems: "start",
        }}
      >
        {/* Active quests */}
        <section>
          <SectionHeading action={<Badge tone="gold" size="sm">3 Active</Badge>}>
            Active Quests
          </SectionHeading>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {activeQuests.slice(0, 2).map((q, i) => (
              <QuestCard key={i} {...q} />
            ))}
          </div>
        </section>

        {/* Recent events */}
        <section>
          <SectionHeading>Recent Events</SectionHeading>
          <Card variant="raised" padding="md">
            <TimelineEvent
              time="Session 4 · Dusk"
              element="tide"
              kind="Discovery"
              title="The Bell Tolls Underwater"
              summary="The bell still rang beneath the waterline — and something answered."
            />
            <TimelineEvent
              time="Session 4 · Night"
              element="flame"
              kind="Combat"
              title="Ambush on Gull-Pier"
              summary="A rival crew struck; two were taken alive for questioning."
            />
            <TimelineEvent
              element="blood"
              cliffhanger
              last
              title="A Hand Breaks the Surface"
              summary="From the black water, something reached for Maelis's ankle."
            />
          </Card>
        </section>
      </div>
    </div>
  );
}
