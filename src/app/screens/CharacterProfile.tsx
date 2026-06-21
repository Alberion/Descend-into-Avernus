import {
  Card,
  StatChip,
  ProgressBar,
  ElementBadge,
  ElementSigil,
  Badge,
  ItemCard,
  RelationshipMeter,
  Button,
} from "../../components";
import { SectionHeading } from "./SectionHeading";

const RELATIONSHIPS: [string, string, number][] = [
  ["Korrin Ash", "Shieldmate", 62],
  ["Sél the Quiet", "Uneasy ally", 18],
  ["Harbormaster Vell", "Owed a debt", -15],
];

export function CharacterProfile() {
  const el = "tide" as const;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 28, alignItems: "start" }}>
      {/* Left: crest + stats */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          position: "sticky",
          top: 100,
        }}
      >
        <Card variant="magical" element={el} padding="none" style={{ overflow: "hidden" }}>
          <div
            style={{
              position: "relative",
              height: 240,
              background: `radial-gradient(120% 90% at 50% 0%, var(--el-${el}-soft), var(--color-deep) 72%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ElementSigil element={el} size={130} glow tone="soft" />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, transparent 50%, var(--surface-card-raised))",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                padding: "6px 12px",
                borderRadius: "var(--radius-pill)",
                background: "var(--surface-glass)",
                border: `1px solid var(--el-${el}-border)`,
                backdropFilter: "blur(6px)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: 9,
                  letterSpacing: "var(--tracking-caps)",
                  color: "var(--text-faint)",
                }}
              >
                LEVEL
              </div>
              <div
                style={{
                  fontFamily: "var(--font-numeric)",
                  fontWeight: 800,
                  fontSize: 20,
                  color: `var(--el-${el}-text)`,
                }}
              >
                7
              </div>
            </div>
          </div>
          <div style={{ padding: "var(--space-5)" }}>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 900,
                fontSize: "var(--text-2xl)",
                letterSpacing: "0.03em",
                color: "var(--text-heading)",
              }}
            >
              Maelis Vorn
            </h2>
            <p
              style={{
                margin: "4px 0 14px",
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-sm)",
                color: "var(--text-muted)",
              }}
            >
              Tidecaller · Cleric of the Deep
            </p>
            <ElementBadge element={el} label="Tide" />
            <div style={{ marginTop: 16 }}>
              <ProgressBar
                value={1250}
                max={2000}
                element={el}
                label="Experience"
                showValue
                glow
                size="sm"
              />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 8,
                marginTop: 16,
              }}
            >
              <StatChip label="HP" value="38" sub="/45" element="tide" align="center" size="sm" />
              <StatChip label="AC" value="16" align="center" size="sm" />
              <StatChip label="Will" value="+6" element="light" align="center" size="sm" />
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <Button size="sm" element={el} block>
                Level Up
              </Button>
              <Button size="sm" variant="ghost" block>
                Edit
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Right: bio, relationships, inventory */}
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        <section>
          <SectionHeading>Backstory</SectionHeading>
          <Card variant="raised" padding="lg">
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-serif)",
                fontSize: "var(--text-md)",
                lineHeight: "var(--leading-relaxed)",
                color: "var(--text-body)",
              }}
            >
              Raised by the lighthouse-keepers of Saltmere, Maelis heard the deep long before she
              could name it. When the harbor's wells ran black, she took the tide's calling — and its
              price. She seeks the drowned bell because she already knows what it will say.
            </p>
            <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
              <Badge tone="neutral" variant="outline">
                Lawful Neutral
              </Badge>
              <Badge tone="arcane" variant="outline">
                Folk of the Coast
              </Badge>
              <Badge tone="gold" variant="outline">
                Seeks the Bell
              </Badge>
            </div>
          </Card>
        </section>

        <section>
          <SectionHeading>Relationships</SectionHeading>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {RELATIONSHIPS.map(([n, r, v]) => (
              <Card key={n} variant="base" padding="md">
                <div
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 600,
                    fontSize: "var(--text-sm)",
                    color: "var(--text-heading)",
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-xs)",
                    color: "var(--text-faint)",
                    marginBottom: 12,
                  }}
                >
                  {r}
                </div>
                <RelationshipMeter value={v} showLabel={false} />
              </Card>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading>Attuned Items</SectionHeading>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 18,
            }}
          >
            <ItemCard
              name="Tideglass Charm"
              type="Wondrous Item"
              rarity="epic"
              element="tide"
              attuned
              flavor="It hums louder when the sea lies."
              effects={["+1 vs charm", "Breathe underwater 10 min/day"]}
              style={{ width: "100%" }}
            />
            <ItemCard
              name="Deeplight Censer"
              type="Holy Symbol"
              rarity="rare"
              element="light"
              flavor="A lantern for places the sun forgot."
              effects={["Channel Divinity: Tide's Mercy"]}
              style={{ width: "100%" }}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
