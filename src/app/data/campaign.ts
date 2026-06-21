/**
 * Demo campaign content for "Tides of Saltmere".
 * Static data the screens read from — swap for a real data source later.
 */
import type { ElementName } from "../../lib/types";
import type { CharacterStat } from "../../components/cards/CharacterCard";
import type { QuestStatus } from "../../components/cards/QuestCard";
import type { NpcStatus } from "../../components/cards/NpcCard";

export interface PartyMember {
  name: string;
  title: string;
  element: ElementName;
  level: number;
  xp: { value: number; max: number };
  player: string;
  stats: CharacterStat[];
}

export const PARTY: PartyMember[] = [
  {
    name: "Maelis Vorn",
    title: "Tidecaller · Cleric",
    element: "tide",
    level: 7,
    xp: { value: 1250, max: 2000 },
    player: "Rina",
    stats: [
      { label: "HP", value: 38, sub: "/45" },
      { label: "AC", value: 16 },
      { label: "Will", value: "+6", element: "light" },
      { label: "Spd", value: 30 },
    ],
  },
  {
    name: "Korrin Ash",
    title: "Emberblade · Fighter",
    element: "flame",
    level: 7,
    xp: { value: 980, max: 2000 },
    player: "Theo",
    stats: [
      { label: "HP", value: 52, sub: "/52" },
      { label: "AC", value: 18 },
      { label: "Str", value: "+5" },
      { label: "Spd", value: 30 },
    ],
  },
  {
    name: "Sél the Quiet",
    title: "Veilwalker · Rogue",
    element: "shadow",
    level: 6,
    xp: { value: 1600, max: 1800 },
    player: "Mara",
    stats: [
      { label: "HP", value: 34, sub: "/40" },
      { label: "AC", value: 15 },
      { label: "Dex", value: "+7" },
      { label: "Spd", value: 35 },
    ],
  },
];

export interface Quest {
  title: string;
  element: ElementName;
  status: QuestStatus;
  giver: string;
  location: string;
  objective: string;
  progress?: { value: number; max: number };
  reward: string;
}

export const QUESTS: Quest[] = [
  {
    title: "The Drowned Bell",
    element: "tide",
    status: "active",
    giver: "Harbormaster Vell",
    location: "Saltmere Docks",
    objective: "Recover the bronze bell from the flooded crypt before the tide returns.",
    progress: { value: 2, max: 3 },
    reward: "240 gp · Tideglass Charm",
  },
  {
    title: "Embers of the Ash Court",
    element: "flame",
    status: "active",
    giver: "Lady Cinquefoil",
    location: "The High Kiln",
    objective: "Discover who set the warehouse fire — and why it spared one crate.",
    progress: { value: 1, max: 4 },
    reward: "The Cinder Writ",
  },
  {
    title: "The Quiet Names",
    element: "shadow",
    status: "active",
    giver: "Unknown",
    location: "—",
    objective: "Decode the second ledger lifted from Vell's counting house.",
    progress: { value: 0, max: 2 },
    reward: "???",
  },
  {
    title: "Stone the Wells Remember",
    element: "stone",
    status: "completed",
    giver: "Elder Marn",
    location: "Saltmere Commons",
    objective: "Cleanse the blackened wells beneath the old quarter.",
    reward: "Goodwill of the Commons · 80 gp",
  },
  {
    title: "The Captain's Bargain",
    element: "tide",
    status: "failed",
    giver: "Captain Rhoss",
    location: "The Gull-Pier",
    objective: "Deliver the sealed crate before the night tide. (Crate lost in the ambush.)",
    reward: "Forfeit · 0 gp",
  },
];

export interface Npc {
  name: string;
  role: string;
  faction: string;
  element: ElementName;
  relationship: number;
  status: NpcStatus;
  firstMet: string;
  note: string;
}

export const NPCS: Npc[] = [
  {
    name: "Harbormaster Vell",
    role: "Keeper of the Saltmere Docks",
    faction: "Merchants' Tide",
    element: "tide",
    relationship: -15,
    status: "alive",
    firstMet: "Session 3",
    note: "Lied about the bell. His ledger hides a second set of names.",
  },
  {
    name: "Lady Cinquefoil",
    role: "Patron of the Ash Court",
    faction: "The High Kiln",
    element: "flame",
    relationship: 40,
    status: "alive",
    firstMet: "Session 2",
    note: "Generous, but every gift is a contract in disguise.",
  },
  {
    name: "Elder Marn",
    role: "Voice of the Commons",
    faction: "Saltmere Commons",
    element: "stone",
    relationship: 70,
    status: "alive",
    firstMet: "Session 1",
    note: "The party cleansed his wells; he would shelter them from the Watch.",
  },
  {
    name: "The Quiet Captain",
    role: "Unknown smuggler-lord",
    faction: "—",
    element: "shadow",
    relationship: -65,
    status: "unknown",
    firstMet: "Session 4",
    note: "Calls Maelis by name from beneath the water. Wants the bell returned.",
  },
  {
    name: "Captain Rhoss",
    role: "Master of the Gull-Pier",
    faction: "Free Hulls",
    element: "storm",
    relationship: -30,
    status: "wounded",
    firstMet: "Session 3",
    note: "Blames the party for the lost crate. Holds a grudge and a debt.",
  },
  {
    name: "Sister Aume",
    role: "Lighthouse-keeper",
    faction: "Folk of the Coast",
    element: "light",
    relationship: 55,
    status: "alive",
    firstMet: "Session 2",
    note: "Raised Maelis. Knows more about the deep than she admits.",
  },
];

export interface Place {
  name: string;
  region: string;
  element: ElementName;
  mood: string;
  description: string;
  points: string[];
  discovered?: boolean;
}

export const PLACES: Place[] = [
  {
    name: "Saltmere Docks",
    region: "The Drowned Coast",
    element: "tide",
    mood: "Tense",
    description:
      "A creaking maze of piers where every catch hides a secret and the tide keeps its own ledger.",
    points: ["The Drowned Bell", "Vell's Counting House", "Gull-Pier Market"],
  },
  {
    name: "The High Kiln",
    region: "Ash Court",
    element: "flame",
    mood: "Opulent",
    description:
      "Glassworks and gilded debt halls where the Ash Court trades in fire and favor alike.",
    points: ["Lady Cinquefoil's Solar", "The Cinder Vault", "Glassblowers' Row"],
  },
  {
    name: "Saltmere Commons",
    region: "The Drowned Coast",
    element: "stone",
    mood: "Weary",
    description:
      "The old quarter, where blackened wells were cleansed and the people remember a kindness.",
    points: ["The Mended Wells", "Elder Marn's Hall"],
    discovered: true,
  },
];

export interface LoreFragment {
  title: string;
  element: ElementName;
  body: string;
}

export const LORE: LoreFragment[] = [
  {
    title: "The Tide's Ledger",
    element: "tide",
    body: "Every debt to the sea is eventually called in — and the sea never forgets a name.",
  },
  {
    title: "The Ash Court",
    element: "flame",
    body: "Born from a city that burned twice, the Court trades favors the way others trade coin.",
  },
  {
    title: "The Quiet Names",
    element: "shadow",
    body: "A second ledger, written in a hand no living scribe will claim.",
  },
];
