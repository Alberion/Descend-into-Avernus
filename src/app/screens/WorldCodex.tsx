import { LocationCard, Card, ElementBadge } from "../../components";
import { PLACES, LORE } from "../data/campaign";
import { SectionHeading } from "./SectionHeading";

export function WorldCodex() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <section>
        <SectionHeading>Locations</SectionHeading>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 18,
          }}
        >
          {PLACES.map((p, i) => (
            <LocationCard key={i} {...p} style={{ width: "100%" }} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading>Lore Fragments</SectionHeading>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 18,
          }}
        >
          {LORE.map(({ title, element, body }) => (
            <Card key={title} variant="base" element={element} padding="lg">
              <ElementBadge element={element} size="sm" />
              <h3
                style={{
                  margin: "12px 0 8px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 900,
                  fontSize: "var(--text-lg)",
                  letterSpacing: "0.03em",
                  color: "var(--text-heading)",
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontFamily: "var(--font-serif)",
                  fontSize: "var(--text-sm)",
                  fontStyle: "italic",
                  lineHeight: "var(--leading-relaxed)",
                  color: "var(--text-muted)",
                }}
              >
                {body}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
