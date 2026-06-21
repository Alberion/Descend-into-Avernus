import { NpcCard, Card, Badge, Button } from "../../components";
import { NPCS } from "../data/campaign";

export function NpcArchive() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <Card
        variant="raised"
        padding="md"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Badge tone="gold">17 Entries</Badge>
          <Badge tone="success" variant="outline" dot>
            14 Alive
          </Badge>
          <Badge tone="warning" variant="outline" dot>
            1 Wounded
          </Badge>
          <Badge tone="arcane" variant="outline" dot>
            2 Unknown
          </Badge>
        </div>
        <Button size="sm">+ New Entry</Button>
      </Card>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: 18,
        }}
      >
        {NPCS.map((n, i) => (
          <NpcCard key={i} {...n} />
        ))}
      </div>
    </div>
  );
}
