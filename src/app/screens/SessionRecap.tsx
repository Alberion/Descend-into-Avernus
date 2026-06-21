import {
  Card,
  TimelineEvent,
  ItemCard,
  NpcCard,
  Badge,
  Button,
  ElementBadge,
  StatChip,
} from "../../components";
import { SectionHeading } from "./SectionHeading";

export function SessionRecap() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      {/* Hero */}
      <Card variant="magical" padding="none" style={{ overflow: "hidden" }}>
        <div
          style={{
            position: "relative",
            padding: "40px 36px",
            background:
              "radial-gradient(120% 120% at 80% 0%, var(--el-tide-soft), transparent 55%), linear-gradient(160deg, var(--surface-card-raised), var(--color-deep))",
          }}
        >
          <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
            <Badge tone="gold" variant="solid">
              Previously On
            </Badge>
            <ElementBadge element="tide" label="Nautical Arc" />
          </div>
          <div
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "var(--text-2xs)",
              letterSpacing: "var(--tracking-caps)",
              textTransform: "uppercase",
              color: "var(--text-faint)",
            }}
          >
            Session 04 · The 12th of Highmoon
          </div>
          <h2
            style={{
              margin: "8px 0 14px",
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              fontSize: "var(--text-4xl)",
              letterSpacing: "0.03em",
              color: "var(--text-heading)",
              lineHeight: 1.05,
            }}
          >
            The Drowned Bell
          </h2>
          <p
            style={{
              margin: 0,
              maxWidth: 640,
              fontFamily: "var(--font-serif)",
              fontSize: "var(--text-md)",
              lineHeight: "var(--leading-relaxed)",
              color: "var(--text-body)",
            }}
          >
            The party followed the smugglers' trail beneath the Saltmere docks, where a flooded crypt
            still rang with a bell no living hand had touched in a century. They were not the only
            ones listening.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
            <StatChip label="Duration" value="3h 40m" />
            <StatChip label="XP Gained" value="1,250" sub="XP" element="light" />
            <StatChip label="Loot" value="3" element="stone" />
            <StatChip label="Casualties" value="0" element="nature" />
          </div>
        </div>
      </Card>

      {/* Opening summary as journal note */}
      <Card variant="parchment" padding="lg">
        <div
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "var(--text-2xs)",
            letterSpacing: "var(--tracking-caps)",
            textTransform: "uppercase",
            color: "#8A6E45",
            marginBottom: 8,
          }}
        >
          From the Chronicler's Journal
        </div>
        <p
          style={{
            margin: 0,
            fontFamily: "var(--font-script)",
            fontSize: "var(--text-xl)",
            lineHeight: 1.45,
            color: "var(--color-parchment-ink)",
          }}
        >
          We should have known the harbormaster lied. The bell wasn't a relic — it was a summons.
          And whatever it called, it answered in our own tongue.
        </p>
      </Card>

      <div
        style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 28, alignItems: "start" }}
      >
        {/* Key events */}
        <section>
          <SectionHeading>Key Events</SectionHeading>
          <Card variant="raised" padding="md">
            <TimelineEvent
              time="Act I"
              element="tide"
              kind="Discovery"
              title="Into the Flooded Crypt"
              summary="A hidden sluice gate opened the way below the waterline."
            />
            <TimelineEvent
              time="Act II"
              element="storm"
              kind="Decision"
              title="The Bell or the Captive"
              summary="The party chose to free the chained prisoner first — costing them the tide's window."
            />
            <TimelineEvent
              time="Act III"
              element="flame"
              kind="Combat"
              title="Ambush on Gull-Pier"
              summary="A rival crew struck as they surfaced; two were taken alive."
            />
            <TimelineEvent
              element="blood"
              cliffhanger
              last
              title="A Hand Breaks the Surface"
              summary="From the black water, something reached for Maelis's ankle — and knew her name."
            />
          </Card>
        </section>

        {/* Side rail: NPC + loot */}
        <section style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <SectionHeading>NPCs Met</SectionHeading>
            <NpcCard
              name="Harbormaster Vell"
              role="Keeper of the Saltmere Docks"
              faction="Merchants' Tide"
              element="tide"
              relationship={-15}
              status="alive"
              firstMet="Session 3"
              note="Lied about the bell. His ledger hides a second set of names."
            />
          </div>
          <div>
            <SectionHeading>Loot Gained</SectionHeading>
            <ItemCard
              name="Tideglass Charm"
              type="Wondrous Item · Attunement"
              rarity="epic"
              element="tide"
              attuned
              flavor="It hums faintly when the sea is near, and louder when it lies."
              effects={["+1 to saves against being charmed", "Breathe underwater 10 min / day"]}
              style={{ width: "100%" }}
            />
          </div>
        </section>
      </div>

      {/* Cliffhanger / next */}
      <Card variant="base" element="blood" padding="lg" style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "var(--text-2xs)",
            letterSpacing: "var(--tracking-caps)",
            textTransform: "uppercase",
            color: "var(--el-blood-text)",
            marginBottom: 8,
          }}
        >
          Next Session
        </div>
        <p
          style={{
            margin: "0 auto",
            maxWidth: 560,
            fontFamily: "var(--font-serif)",
            fontSize: "var(--text-lg)",
            fontStyle: "italic",
            lineHeight: "var(--leading-relaxed)",
            color: "var(--text-body)",
          }}
        >
          Who — or what — calls the party by name from beneath Saltmere? And what does it want
          returned?
        </p>
        <div style={{ marginTop: 20 }}>
          <Button element="blood">Begin Session 05</Button>
        </div>
      </Card>
    </div>
  );
}
