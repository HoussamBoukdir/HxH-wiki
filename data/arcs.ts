import type { Arc } from "@/types";

export const arcs: Arc[] = [
  {
    slug: "hunter-exam",
    title: "Hunter Exam",
    japaneseTitle: "ハンター試験編",
    order: 1,
    summary:
      "Gon leaves Whale Island to sit the notoriously deadly Hunter Exam, where he meets Killua, Kurapika, and Leorio. The four navigate a gauntlet of physical, mental, and moral trials designed to eliminate all but the most capable applicants.",
    chapters: "1–29",
    episodes: "1–20 (2011 series)",
    keyEvents: [
      "Gon meets Killua, Kurapika, and Leorio aboard the exam ship",
      "The trial by Trick Tower separates and tests the applicants individually",
      "Gon, Killua, Kurapika, and Leorio all pass the 287th Hunter Exam",
    ],
    accentColor: "hunter",
  },
  {
    slug: "yorknew-city",
    title: "Yorknew City",
    japaneseTitle: "ヨークシン編",
    order: 3,
    summary:
      "The group travels to Yorknew City for a black market auction, unaware the Phantom Troupe has arrived to steal an entire collection of Kurta scarlet eyes. Kurapika's long-awaited confrontation with his clan's killers begins.",
    chapters: "80–165",
    episodes: "40–58 (2011 series)",
    keyEvents: [
      "The Phantom Troupe massacres the Ten Dons' guards to seize the auction's treasures",
      "Kurapika restrains and interrogates Troupe member Uvogin",
      "Chrollo Lucilfer is captured and sealed by Kurapika's chains",
    ],
    accentColor: "spider",
  },
  {
    slug: "greed-island",
    title: "Greed Island",
    japaneseTitle: "グリードアイランド編",
    order: 4,
    summary:
      "Gon and Killua enter Greed Island, a Nen-based trading card game turned real, to track down clues left by Ging. Under Biscuit Krueger's brutal tutelage, they transform from talented amateurs into disciplined Nen users.",
    chapters: "116–186",
    episodes: "40–58 continued / 59–75 (2011 series)",
    keyEvents: [
      "Gon and Killua begin formal Nen training under Biscuit Krueger",
      "The pair collect Spell Cards while surviving the game's dangerous bounty hunters",
      "Gon receives a message from Ging pointing toward the Chimera Ant crisis",
    ],
    accentColor: "hunter",
  },
  {
    slug: "chimera-ant",
    title: "Chimera Ant",
    japaneseTitle: "キメラアント編",
    order: 5,
    summary:
      "A new species of Chimera Ants threatens humanity as their King, Meruem, rapidly evolves toward absolute power. The Hunter Association mobilizes its strongest members for an all-out war, while Gon spirals toward a devastating confrontation over Kite's fate.",
    chapters: "187–316",
    episodes: "76–121 (2011 series)",
    keyEvents: [
      "Chairman Netero leads a covert strike force into NGL",
      "Meruem's Royal Guards, Neferpitou, Shaiapouf, and Menthuthuyoupi, defend the palace",
      "Gon unleashes a forbidden Nen technique against Neferpitou after learning Kite's fate",
      "Netero sacrifices himself in a final duel against Meruem",
      "Meruem's final days playing gungi with Komugi close out the arc",
    ],
    accentColor: "nen-manipulator",
  },
  {
    slug: "election-arc",
    title: "13th Hunter Chairman Election",
    japaneseTitle: "会長選挙編",
    order: 6,
    summary:
      "In the aftermath of Netero's death, the Hunter Association holds an election for its next Chairman, drawing candidates and political maneuvering from across the organization, including a returning Gon and Killua on the mend.",
    chapters: "317–348",
    episodes: "122–131 (2011 series)",
    keyEvents: [
      "Twelve candidates vie for the Chairman seat via a multi-round voting process",
      "Killua reconnects with his hidden sibling, Alluka",
      "Cheadle Yorkshire is elected as the 13th Chairman",
    ],
    accentColor: "license",
  },
];

export function getArcBySlug(slug: string): Arc | undefined {
  return arcs.find((a) => a.slug === slug);
}
