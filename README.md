# Descend into Avernus — Arcane Codex

A DnD **campaign-recap companion app**, implemented from the Claude Design
*Arcane Codex* design system (Direction A: elegant dark-fantasy archive — deep
navy backgrounds, gold accents, glowing runes, an elemental theme layer).

This is the real, runnable version of the design bundle: **Vite + React +
TypeScript**, with the design tokens shipped as CSS custom properties and the
15 design-system primitives ported as a typed, reusable component library.

The demo campaign is *Tides of Saltmere*.

## Run

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # typecheck (tsc -b) + production build to dist/
npm run preview  # serve the production build
```

## What's here

```
src/
  styles/
    styles.css              # global entry — @imports the token layer + fonts
    app.css                 # app chrome: page-enter transition, gilded scrollbar
    tokens/                 # the design system's CSS custom properties (verbatim)
      colors.css  elements.css  typography.css  spacing.css  base.css  fonts.css
  lib/
    types.ts                # ElementName, Rarity, shared types
  components/               # the reusable design-system library
    core/      Button · Badge · StatChip · ProgressBar
    elemental/ ElementSigil · ElementBadge · RarityBadge
    cards/     Card · QuestCard · CharacterCard · NpcCard · LocationCard
               ItemCard · TimelineEvent · RelationshipMeter
    index.ts                # barrel export (import everything from "./components")
  app/
    AppShell.tsx            # sidebar + campaign-header chrome, nav state
    data/campaign.ts        # static "Tides of Saltmere" demo content (typed)
    screens/
      Dashboard · SessionRecap · CharacterProfile · QuestLog · NpcArchive · WorldCodex
      SectionHeading.tsx    # shared gilded section header
  App.tsx                   # wires the shell + screens, client-side nav
  main.tsx                  # React entry
```

### Screens (click the sidebar to switch)

| Screen | What it shows |
|--------|---------------|
| **Campaign** | Overview hero, party hero-cards, active quests, recent-events timeline |
| **Session Recap** | In-world "Previously on…" artifact: hero, chronicler's note, key-events timeline, NPC + loot rail, cliffhanger |
| **The Party** | A single character profile: crest, stats, XP, relationships, attuned items |
| **Quest Log** | Element-filterable quest list, split into active / resolved |
| **NPC Archive** | Grid of NPC cards with relationship meters |
| **World Codex** | Locations grid + lore fragments |

## Design fidelity notes

- **Tokens are copied verbatim** from the design bundle (`tokens/*.css`), so colors,
  spacing, type scale, shadows, glows, elemental and rarity layers match exactly.
- **Components preserve the prototype's visual logic** (inline styles referencing
  CSS variables), now with full TypeScript prop contracts and JSDoc.
- **Fonts are Google-Fonts stand-ins** chosen by the design (the moodboard named
  bespoke faces "Eldritch Serif" / "Luminora Sans"): **Cinzel** (display/heading),
  **Mulish** (body/UI), **Spectral** (lore serif), **Caveat** (handwritten notes).
  Loaded via `@import` in `tokens/fonts.css`. Swap for licensed faces if you have them.
- **Artwork is elemental-gradient placeholders.** Pass real images via the
  `portrait` / `banner` / `avatar` / `icon` props on the relevant cards.

## Provenance

Implemented from the Claude Design handoff bundle (`../project/`, "Arcane Codex").
Component prop names and behavior mirror the original `.jsx` prototypes and their
`.d.ts` contracts; the screens mirror `ui_kits/arcane-codex/`.
