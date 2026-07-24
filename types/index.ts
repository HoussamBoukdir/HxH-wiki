export type NenType =
  | "Enhancer"
  | "Transmuter"
  | "Conjurer"
  | "Manipulator"
  | "Emitter"
  | "Specialist"
  | "Unknown";

export type CharacterStatus = "Alive" | "Deceased" | "Unknown";

export interface Technique {
  name: string;
  description: string;
}

export interface CharacterRelationship {
  name: string;
  slug: string;
  relation: string;
}

export interface Character {
  slug: string;
  name: string;
  japaneseName: string;
  romaji?: string;
  tagline: string;
  description: string;
  nenType: NenType;
  abilities: string[];
  techniques: Technique[];
  occupation: string[];
  affiliations: { name: string; slug: string }[];
  status: CharacterStatus;
  age: string;
  height?: string;
  weight?: string;
  birthday?: string;
  bloodType?: string;
  mangaDebut: string;
  animeDebut: string;
  voiceActors: { language: string; name: string }[];
  relationships: CharacterRelationship[];
  trivia: string[];
  accentColor: string;
  featured?: boolean;
}

export interface Arc {
  slug: string;
  title: string;
  japaneseTitle: string;
  order: number;
  summary: string;
  chapters: string;
  episodes: string;
  keyEvents: string[];
  accentColor: string;
}

export interface Organization {
  slug: string;
  name: string;
  japaneseName?: string;
  description: string;
  members: string[];
  accentColor: string;
}

export interface NenCategory {
  type: NenType;
  title: string;
  description: string;
  traits: string[];
  color: string;
}
