import type { Organization } from "@/types";

export const organizations: Organization[] = [
  {
    slug: "hunter-association",
    name: "Hunter Association",
    japaneseName: "ハンター協会",
    description:
      "A vast international organization that licenses and oversees professional Hunters — an elite class of individuals granted extensive legal privileges to pursue treasure, rare creatures, criminals, and knowledge. Membership is earned only by passing the notoriously lethal annual Hunter Exam.",
    members: ["Isaac Netero", "Ging Freecss", "Kite", "Biscuit Krueger"],
    accentColor: "hunter",
  },
  {
    slug: "phantom-troupe",
    name: "Phantom Troupe",
    japaneseName: "幻影旅団 (Genei Ryodan)",
    description:
      "A band of thirteen S-Class criminals, each marked with a spider tattoo bearing a number, responsible for some of the world's most infamous heists and massacres, including the annihilation of the Kurta clan. Led by Chrollo Lucilfer, the Troupe operates with ruthless internal loyalty.",
    members: ["Chrollo Lucilfer", "Hisoka Morow (former)", "Machi", "Feitan", "Shalnark", "Nobunaga", "Uvogin"],
    accentColor: "spider",
  },
  {
    slug: "zoldyck-family",
    name: "Zoldyck Family",
    japaneseName: "ゾルディック家",
    description:
      "One of the world's most feared and respected families of professional assassins, operating from a heavily fortified estate on Kukuroo Mountain. Each generation is trained from early childhood in combat, poison resistance, and psychological conditioning.",
    members: ["Silva Zoldyck", "Illumi Zoldyck", "Killua Zoldyck", "Alluka Zoldyck"],
    accentColor: "ink-faint",
  },
  {
    slug: "chimera-ants",
    name: "Chimera Ants",
    japaneseName: "キメラ=アント",
    description:
      "A rapidly evolving ant species that gains the physical and behavioral traits of any creature it consumes. Under a King's leadership, the colony threatens to reshape the ecosystem of an entire region before the Hunter Association intervenes.",
    members: ["Meruem", "Neferpitou", "Shaiapouf", "Menthuthuyoupi"],
    accentColor: "nen-manipulator",
  },
];

export function getOrganizationBySlug(slug: string): Organization | undefined {
  return organizations.find((o) => o.slug === slug);
}
