import type { Character } from "@/types";

export const characters: Character[] = [
  {
    slug: "gon-freecss",
    name: "Gon Freecss",
    japaneseName: "ゴン=フリークス",
    romaji: "Gon Furīkusu",
    tagline: "The boy who chased his father to become a Hunter",
    description:
      "Gon grew up on Whale Island raised by his aunt Mito, believing his father Ging died on a Hunter expedition. Upon learning Ging is alive and simply chose Hunting over fatherhood, Gon resolves to pass the Hunter Exam himself so he can meet him one day. His instinct for combat and unshakable optimism let him hold his own against far more experienced fighters, though his single-mindedness can push him to reckless extremes.",
    nenType: "Enhancer",
    abilities: [
      "Superhuman physical instincts and reflexes",
      "Extraordinary aura control for his age",
      "Master fisherman-honed perception",
      "Rapid Nen growth under pressure",
    ],
    techniques: [
      {
        name: "Jajanken",
        description:
          "A rock-paper-scissors themed Enhancer technique. Rock (Scissors) is a devastating punch, Paper is a long-range aura shot, and Scissors (Rock) is a piercing thrust, each requiring a charge-up period.",
      },
      {
        name: "Janken's Third Form",
        description:
          "Gon's original Scissors variant, a stabbing strike with fingers rigid as blades, used before he refined the set into its final form.",
      },
    ],
    occupation: ["Rookie Hunter"],
    affiliations: [{ name: "Hunter Association", slug: "hunter-association" }],
    status: "Alive",
    age: "12 (Hunter Exam) / 14 (Chimera Ant arc)",
    height: "154 cm",
    weight: "42 kg",
    birthday: "May 5",
    bloodType: "O",
    mangaDebut: "Chapter 1",
    animeDebut: "Episode 1 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Megumi Han" },
      { language: "English", name: "Erica Mendez" },
    ],
    relationships: [
      { name: "Ging Freecss", slug: "ging-freecss", relation: "Father" },
      { name: "Killua Zoldyck", slug: "killua-zoldyck", relation: "Best friend" },
      { name: "Kite", slug: "kite", relation: "Mentor" },
    ],
    trivia: [
      "Gon passed the 287th Hunter Exam alongside Killua, Kurapika, and Leorio.",
      "His fishing rod doubles as a weapon, reinforced with his own aura.",
      "Gon's hair famously stands on end when his aura output spikes dramatically.",
    ],
    accentColor: "nen-enhancer",
    featured: true,
  },
  {
    slug: "killua-zoldyck",
    name: "Killua Zoldyck",
    japaneseName: "キルア=ゾルディック",
    romaji: "Kirua Zorudikku",
    tagline: "Heir to a family of assassins who chose friendship instead",
    description:
      "Trained from infancy by the Zoldyck family of professional assassins, Killua possesses lightning reflexes, godlike stamina, and an instinct for killing that terrifies opponents twice his age. Meeting Gon during the Hunter Exam gives him something his upbringing never offered: a genuine friend. Over the course of the series he wrestles with breaking free of his family's conditioning and choosing his own path.",
    nenType: "Transmuter",
    abilities: [
      "Godspeed reflexes and superhuman speed",
      "Electrical aura generation trained since childhood",
      "Resistance to poison and torture from Zoldyck conditioning",
      "Expert assassin's stealth and infiltration skills",
    ],
    techniques: [
      {
        name: "Godspeed (Whirlwind)",
        description:
          "Killua channels electric aura through his body to move at speeds that appear to bystanders as teleportation, developed after training with living lightning.",
      },
      {
        name: "Thunderbolt (Narukami)",
        description: "A concentrated electric shock delivered through direct contact, capable of stopping a person's heart.",
      },
      {
        name: "Yo-Yos",
        description: "A pair of aura-reinforced steel yo-yos used as both bludgeoning weapons and utility tools for improvised traps.",
      },
    ],
    occupation: ["Rookie Hunter", "Former Zoldyck family assassin"],
    affiliations: [
      { name: "Hunter Association", slug: "hunter-association" },
      { name: "Zoldyck Family", slug: "zoldyck-family" },
    ],
    status: "Alive",
    age: "12 (Hunter Exam) / 14 (Chimera Ant arc)",
    height: "158 cm",
    weight: "45 kg",
    birthday: "July 7",
    bloodType: "O",
    mangaDebut: "Chapter 1",
    animeDebut: "Episode 1 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Mariya Ise" },
      { language: "English", name: "Cristina Vee" },
    ],
    relationships: [
      { name: "Gon Freecss", slug: "gon-freecss", relation: "Best friend" },
      { name: "Illumi Zoldyck", slug: "illumi-zoldyck", relation: "Older brother" },
      { name: "Silva Zoldyck", slug: "silva-zoldyck", relation: "Father" },
      { name: "Alluka Zoldyck", slug: "alluka-zoldyck", relation: "Younger sibling" },
    ],
    trivia: [
      "Killua can turn his fingers into claws or skeletal blades using minimal transmutation.",
      "His resting heart rate is famously slow, a byproduct of his family's training regimen.",
      "He has an intense weakness for sweets, especially chocolate-covered treats.",
    ],
    accentColor: "nen-transmuter",
    featured: true,
  },
  {
    slug: "kurapika",
    name: "Kurapika",
    japaneseName: "クラピカ",
    romaji: "Kurapika",
    tagline: "The last of the Kurta, sworn to avenge his clan",
    description:
      "Kurapika is the sole known survivor of the Kurta clan, wiped out by the Phantom Troupe for their scarlet eyes, prized on the black market. Calm and analytical under normal circumstances, Kurapika's eyes turn scarlet and his emotional control collapses into single-minded fury whenever the Troupe is involved. He becomes a Hunter to gain the resources and authority needed to reclaim his clan's stolen eyes and destroy those responsible.",
    nenType: "Conjurer",
    abilities: [
      "Photographic analytical memory",
      "Scarlet eyes that multiply his Nen abilities under emotional duress",
      "Trained legal and negotiation expertise",
      "Chain-based combat honed through the Hunter Exam",
    ],
    techniques: [
      {
        name: "Chain Jail",
        description:
          "A restraint-type conjured chain that renders a Phantom Troupe member immobile, usable only on Troupe members and lethal to Kurapika himself if broken as sworn.",
      },
      {
        name: "Judgment Chain",
        description:
          "A chain that reaches into a target's chest to demand a specific action; failing to comply kills them instantly. Usable only on the Troupe.",
      },
      {
        name: "Dowsing Chain",
        description: "A chain used to detect lies, locate people, or sense Nen auras, functioning like a lie-detector and tracker.",
      },
      {
        name: "Chain Chain (Steal Chain)",
        description: "A bladed chain used as a conventional close-combat weapon, effective against ordinary opponents.",
      },
    ],
    occupation: ["Hunter", "Bodyguard to the Nostrade family"],
    affiliations: [{ name: "Hunter Association", slug: "hunter-association" }],
    status: "Alive",
    age: "17 (Hunter Exam) / 19 (Chimera Ant arc)",
    height: "165 cm",
    weight: "57 kg",
    birthday: "April 4",
    bloodType: "AB",
    mangaDebut: "Chapter 1",
    animeDebut: "Episode 1 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Miyuki Sawashiro" },
      { language: "English", name: "Erika Harlacher" },
    ],
    relationships: [
      { name: "Leorio Paradinight", slug: "leorio-paradinight", relation: "Close friend" },
      { name: "Chrollo Lucilfer", slug: "chrollo-lucilfer", relation: "Sworn enemy" },
    ],
    trivia: [
      "Kurapika's Nen chains only unlock their full power when used against Phantom Troupe members, a restriction he willingly imposed on himself.",
      "He is one of very few characters shown able to use all six Nen categories, a benefit of his oath-based restriction.",
      "His clan's eyes turn scarlet under intense emotion even before Nen awakening.",
    ],
    accentColor: "nen-conjurer",
    featured: true,
  },
  {
    slug: "leorio-paradinight",
    name: "Leorio Paradinight",
    japaneseName: "レオリオ=パラディナイト",
    romaji: "Reorio Paradinaito",
    tagline: "An aspiring doctor chasing a Hunter License to fund medical school",
    description:
      "Leorio takes the Hunter Exam for blunt financial reasons: only a wealthy Hunter's income can pay for medical school. Beneath his brash, money-obsessed exterior is a man driven by grief, having lost a childhood friend to a treatable illness they couldn't afford to cure. He is fiercely loyal and often the emotional conscience of the group.",
    nenType: "Emitter",
    abilities: [
      "Formal medical training and battlefield triage",
      "Blunt-weapon combat with a reinforced briefcase",
      "Strong will and emotional intelligence",
    ],
    techniques: [
      {
        name: "Fists (Remote Punch)",
        description:
          "Leorio channels aura into his knuckles and releases it as a shockwave punch that travels a short distance, an Emitter application of a close-combat strike.",
      },
    ],
    occupation: ["Hunter", "Medical student"],
    affiliations: [{ name: "Hunter Association", slug: "hunter-association" }],
    status: "Alive",
    age: "19 (Hunter Exam) / 21 (Chimera Ant arc)",
    height: "191 cm",
    weight: "83 kg",
    birthday: "March 3",
    mangaDebut: "Chapter 1",
    animeDebut: "Episode 1 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Kappei Yamaguchi" },
      { language: "English", name: "Matthew Mercer" },
    ],
    relationships: [{ name: "Kurapika", slug: "kurapika", relation: "Close friend" }],
    trivia: [
      "Leorio is the oldest of the core four protagonists.",
      "He passed the Hunter Exam and later earned his medical license as well.",
    ],
    accentColor: "nen-emitter",
    featured: true,
  },
  {
    slug: "hisoka-morow",
    name: "Hisoka Morow",
    japaneseName: "ヒソカ=モロウ",
    romaji: "Hisoka Morou",
    tagline: "A bloodthirsty magician who hunts only worthy opponents",
    description:
      "A former Phantom Troupe member expelled for his instability, Hisoka is a professional magician obsessed with fighting opponents at the peak of their potential. He deliberately spares promising fighters, including Gon and Killua, to let them grow stronger for a future confrontation. Unpredictable and narcissistic, he treats combat as a sensual pleasure.",
    nenType: "Transmuter",
    abilities: [
      "Elite-tier Nen mastery ranked among the strongest characters shown",
      "Card-throwing precision combat",
      "Extreme adaptability in battle",
    ],
    techniques: [
      {
        name: "Bungee Gum",
        description:
          "Hisoka's signature Nen, aura with the properties of both rubber and gum: it stretches like elastic and sticks to whatever it touches, used for offense, defense, and restraint.",
      },
      {
        name: "Texture Surprise",
        description: "A Transmutation technique that imprints a two-dimensional image onto a surface, used for camouflage and impersonation.",
      },
    ],
    occupation: ["Professional Magician", "Former Phantom Troupe member (#4)"],
    affiliations: [{ name: "Phantom Troupe", slug: "phantom-troupe" }],
    status: "Alive",
    age: "28",
    height: "187 cm",
    weight: "72 kg",
    birthday: "April 1",
    bloodType: "AB",
    mangaDebut: "Chapter 15",
    animeDebut: "Episode 8 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Daisuke Namikawa" },
      { language: "English", name: "Rob McCollum" },
    ],
    relationships: [
      { name: "Chrollo Lucilfer", slug: "chrollo-lucilfer", relation: "Former colleague, rival" },
      { name: "Illumi Zoldyck", slug: "illumi-zoldyck", relation: "Acquaintance" },
    ],
    trivia: [
      "Hisoka marks people he intends to fight later with an X-shaped tattoo of aura.",
      "He was expelled from the Phantom Troupe for attacking a fellow member, but Chrollo let him live out of curiosity.",
    ],
    accentColor: "nen-transmuter",
  },
  {
    slug: "chrollo-lucilfer",
    name: "Chrollo Lucilfer",
    japaneseName: "クロロ=ルシルフル",
    romaji: "Kuroro Rushirufuru",
    tagline: "Leader of the Phantom Troupe, collector of stolen Nen",
    description:
      "Charismatic and unnervingly calm, Chrollo founded and leads the Phantom Troupe, a band of thirteen S-Class criminals responsible for the Kurta clan massacre. He commands absolute loyalty from his members despite his willingness to sacrifice any of them for the group's goals, and is considered one of the most dangerous Nen users in the series.",
    nenType: "Specialist",
    abilities: [
      "Tactical leadership and battlefield manipulation",
      "Vast repertoire of stolen abilities",
      "Calm, calculated combat instincts",
    ],
    techniques: [
      {
        name: "Skill Hunter (Bandit's Secret)",
        description:
          "Chrollo's Specialist book-type Nen lets him steal another Nen user's ability by killing or incapacitating them and 'reading' it into his book, then use it himself later.",
      },
    ],
    occupation: ["Leader of the Phantom Troupe"],
    affiliations: [{ name: "Phantom Troupe", slug: "phantom-troupe" }],
    status: "Alive",
    age: "26",
    height: "180 cm",
    weight: "68 kg",
    birthday: "September 4",
    bloodType: "A",
    mangaDebut: "Chapter 43",
    animeDebut: "Episode 22 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Kōki Uchiyama" },
      { language: "English", name: "Micah Solusod" },
    ],
    relationships: [
      { name: "Kurapika", slug: "kurapika", relation: "Sworn enemy" },
      { name: "Hisoka Morow", slug: "hisoka-morow", relation: "Former colleague" },
    ],
    trivia: [
      "Chrollo has amassed dozens of stolen Nen abilities in his book, ranked among the largest known ability arsenals.",
      "The number '0' is tattooed on his back, marking his place among the Troupe's numbered members.",
    ],
    accentColor: "nen-specialist",
  },
  {
    slug: "meruem",
    name: "Meruem",
    japaneseName: "メルエム",
    romaji: "Meruemu",
    tagline: "The Chimera Ant King, born to rule and destined to question that purpose",
    description:
      "Born the King of the Chimera Ants, Meruem is engineered by nature to be the strongest life form on Earth, absorbing the abilities and instincts of everything he consumes. Initially a remorseless conqueror, his encounters with the Hunter Association's chairman and later with Komugi, a blind gungi prodigy, slowly awaken empathy and self-doubt in a being built solely for supremacy.",
    nenType: "Specialist",
    abilities: [
      "Absorbs memories and physical traits of anything he eats",
      "Overwhelming raw physical power and regeneration",
      "Rapid, near-instant mastery of any skill he observes",
    ],
    techniques: [
      {
        name: "Nova (Aura Bomb)",
        description:
          "A Nen technique developed in his final moments that condenses his remaining aura into an explosive strong enough to level a wide area.",
      },
    ],
    occupation: ["King of the Chimera Ants"],
    affiliations: [{ name: "Chimera Ants", slug: "chimera-ants" }],
    status: "Deceased",
    age: "0 (matures to physical adulthood within weeks of birth)",
    height: "220 cm",
    mangaDebut: "Chapter 259",
    animeDebut: "Episode 76 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Daisuke Namikawa" },
      { language: "English", name: "Sean Chiplock" },
    ],
    relationships: [
      { name: "Neferpitou", slug: "neferpitou", relation: "Royal Guard" },
      { name: "Komugi", slug: "komugi", relation: "Gungi opponent and companion" },
    ],
    trivia: [
      "Meruem's three Royal Guards were engineered from human, chimera ant, and other DNA specifically to serve him.",
      "His final battle against the Hunter Association chairman is regarded as one of the series' defining confrontations.",
    ],
    accentColor: "nen-specialist",
  },
  {
    slug: "neferpitou",
    name: "Neferpitou",
    japaneseName: "ネフェルピトー",
    romaji: "Neferupitō",
    tagline: "Devoted Royal Guard of the Chimera Ant King",
    description:
      "One of the Chimera Ant King's three Royal Guards, Pitou is a cat-like chimera whose gentle, almost childlike demeanor conceals ruthless combat ability and single-minded devotion to Meruem. Pitou's skill as a healer briefly puts them at odds with their killer instincts when ordered to save a critically injured human.",
    nenType: "Manipulator",
    abilities: [
      "Extreme speed and reflexes for a large frame",
      "Elite hand-to-hand and claw combat",
      "Advanced surgical precision",
    ],
    techniques: [
      {
        name: "Doctor Blythe",
        description:
          "Manipulator puppets in the form of surgical dolls that perform operations far beyond ordinary medicine, capable of restoring even severe brain damage.",
      },
    ],
    occupation: ["Royal Guard to the Chimera Ant King"],
    affiliations: [{ name: "Chimera Ants", slug: "chimera-ants" }],
    status: "Deceased",
    age: "Unknown",
    mangaDebut: "Chapter 187",
    animeDebut: "Episode 61 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Mariya Ise" },
      { language: "English", name: "Christine Marie Cabanos" },
    ],
    relationships: [{ name: "Meruem", slug: "meruem", relation: "Sworn King" }],
    trivia: [
      "Pitou is considered one of the strongest Chimera Ant characters shown fighting on-screen.",
      "Pitou's Nen ability was developed specifically after being ordered to heal a human Meruem had injured.",
    ],
    accentColor: "nen-manipulator",
  },
  {
    slug: "isaac-netero",
    name: "Isaac Netero",
    japaneseName: "アイザック=ネテロ",
    romaji: "Aizakku Netero",
    tagline: "The Chairman of the Hunter Association, undefeated for decades",
    description:
      "A martial arts master and the longtime Chairman of the Hunter Association, Netero built his reputation as one of the most powerful Hunters alive, remaining functionally unbeaten across a lifetime of challenges. In his final battle against Meruem, he pushes past every limit he has, sacrificing his life to give humanity a fighting chance against the Chimera Ant King.",
    nenType: "Enhancer",
    abilities: [
      "Decades of martial arts mastery",
      "Extraordinary aura reserves despite advanced age",
      "Strategic mind honed from leading the Association",
    ],
    techniques: [
      {
        name: "Namu Amida Butsu (100-Type Guanyin Bodhisattva)",
        description:
          "A conjured Buddhist statue construct that Netero can pilot and empower with his aura, escalating to devastating offensive forms in his final fight.",
      },
      {
        name: "Zero Hand",
        description: "Netero's ultimate technique, a point-blank aura blast unleashed as a final, self-sacrificing attack.",
      },
    ],
    occupation: ["Chairman of the Hunter Association"],
    affiliations: [{ name: "Hunter Association", slug: "hunter-association" }],
    status: "Deceased",
    age: "118 (at time of death)",
    mangaDebut: "Chapter 15",
    animeDebut: "Episode 8 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Ginzō Matsuo" },
      { language: "English", name: "Christopher Corey Smith" },
    ],
    relationships: [{ name: "Meruem", slug: "meruem", relation: "Final opponent" }],
    trivia: [
      "Netero was one of the founding judges of the modern Hunter Exam format.",
      "His final battle against Meruem is one of the longest continuous fights depicted in the series.",
    ],
    accentColor: "nen-enhancer",
  },
  {
    slug: "ging-freecss",
    name: "Ging Freecss",
    japaneseName: "ジン=フリークス",
    romaji: "Jin Furīkusu",
    tagline: "A legendary Hunter who chose adventure over fatherhood",
    description:
      "Gon's father and one of the most talented Hunters of his generation, Ging abandoned Gon as an infant to pursue his own obsession with Hunting and unraveling the world's mysteries. Widely regarded as a genius even among Hunters, he deliberately keeps his distance from Gon, believing his son must forge his own path rather than live in his shadow.",
    nenType: "Unknown",
    abilities: [
      "Regarded as one of the most talented Hunters alive",
      "Extensive knowledge of the Hunter Association's inner workings",
      "Skilled at obscuring his own Nen type and abilities from others",
    ],
    techniques: [],
    occupation: ["Hunter", "Former Association executive-level figure"],
    affiliations: [{ name: "Hunter Association", slug: "hunter-association" }],
    status: "Alive",
    age: "Unknown",
    mangaDebut: "Chapter 1 (mentioned); Chapter 71 (appearance)",
    animeDebut: "Episode 39 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Toshihiko Seki" },
      { language: "English", name: "Keith Silverstein" },
    ],
    relationships: [{ name: "Gon Freecss", slug: "gon-freecss", relation: "Son" }],
    trivia: [
      "Ging passed the Hunter Exam at a young age and quickly became a Double-Star Hunter.",
      "His whereabouts and true motivations remain deliberately mysterious for most of the series.",
    ],
    accentColor: "ink-faint",
  },
  {
    slug: "silva-zoldyck",
    name: "Silva Zoldyck",
    japaneseName: "シルバ=ゾルディック",
    romaji: "Shiruba Zorudikku",
    tagline: "Head of the Zoldyck assassin family",
    description:
      "The current head of the Zoldyck family and Killua's father, Silva is a professional assassin whose skill is spoken of with reverence and fear throughout the underworld. Stern and traditional, he expects his children to embrace the family trade but ultimately allows Killua to choose his own life once convinced of his resolve.",
    nenType: "Unknown",
    abilities: [
      "S-Class assassination expertise",
      "Immense raw physical power",
      "Master-level aura concealment",
    ],
    techniques: [],
    occupation: ["Professional assassin", "Head of the Zoldyck family"],
    affiliations: [{ name: "Zoldyck Family", slug: "zoldyck-family" }],
    status: "Alive",
    age: "50",
    mangaDebut: "Chapter 19",
    animeDebut: "Episode 10 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Show Hayami" },
      { language: "English", name: "David Wald" },
    ],
    relationships: [
      { name: "Killua Zoldyck", slug: "killua-zoldyck", relation: "Son" },
      { name: "Illumi Zoldyck", slug: "illumi-zoldyck", relation: "Son" },
    ],
    trivia: [
      "Silva is ranked among the top assassins in the world, commanding extraordinarily high fees.",
      "He and his wife Kikyo run the family's assassination business together.",
    ],
    accentColor: "ink-faint",
  },
  {
    slug: "illumi-zoldyck",
    name: "Illumi Zoldyck",
    japaneseName: "イルミ=ゾルディック",
    romaji: "Irumi Zorudikku",
    tagline: "Killua's eldest brother, an assassin devoted to controlling his family",
    description:
      "The eldest Zoldyck sibling, Illumi is a needle-based assassin who views his family, especially Killua, as tools to be shaped rather than people to know. His calm, near-emotionless demeanor masks an obsessive, controlling attachment to Killua's development, going so far as to implant psychological restraints in him during childhood.",
    nenType: "Manipulator",
    abilities: [
      "Master needle-based manipulation",
      "Elite assassination skill and disguise",
      "Ability to alter his own facial structure",
    ],
    techniques: [
      {
        name: "Needle People",
        description:
          "Illumi implants aura-infused needles into a target's brain or body, allowing him to psychologically manipulate or physically control them without their awareness.",
      },
    ],
    occupation: ["Professional assassin"],
    affiliations: [{ name: "Zoldyck Family", slug: "zoldyck-family" }],
    status: "Alive",
    age: "23",
    mangaDebut: "Chapter 21",
    animeDebut: "Episode 11 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Yūki Ono" },
      { language: "English", name: "Christopher Wehkamp" },
    ],
    relationships: [{ name: "Killua Zoldyck", slug: "killua-zoldyck", relation: "Younger brother" }],
    trivia: [
      "Illumi can reshape his own facial features to disguise himself entirely.",
      "He planted a needle in Killua's brain in early childhood to suppress fear-driven hesitation in combat.",
    ],
    accentColor: "nen-manipulator",
  },
  {
    slug: "kite",
    name: "Kite",
    japaneseName: "カイト",
    romaji: "Kaito",
    tagline: "Ging's former apprentice, mentor to Gon",
    description:
      "A former student of Ging Freecss, Kite is a skilled Hunter who takes Gon and Killua under his wing during an expedition to explore the biological anomalies of NGL. His calm, methodical approach to Nen and fieldwork makes him a valuable teacher, and his fate during the Chimera Ant crisis becomes a defining turning point for Gon.",
    nenType: "Conjurer",
    abilities: [
      "Skilled zoologist and field researcher",
      "Precise Conjurer weapon creation",
      "Deep knowledge passed down from Ging",
    ],
    techniques: [
      {
        name: "Crazy Slots",
        description:
          "A gambling-themed Conjurer ability where Kite spins a slot machine on his arm; the resulting combination determines which conjured weapon he receives, ranging from useless to devastating.",
      },
    ],
    occupation: ["Hunter", "Zoologist"],
    affiliations: [{ name: "Hunter Association", slug: "hunter-association" }],
    status: "Deceased",
    age: "26",
    mangaDebut: "Chapter 128",
    animeDebut: "Episode 45 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Daisuke Namikawa" },
      { language: "English", name: "Ray Chase" },
    ],
    relationships: [
      { name: "Ging Freecss", slug: "ging-freecss", relation: "Mentor" },
      { name: "Gon Freecss", slug: "gon-freecss", relation: "Student" },
    ],
    trivia: [
      "Kite's Crazy Slots ability was inherited conceptually from a technique Ging once used.",
      "After his death, his remains are absorbed and transformed into a Chimera Ant who retains fragments of his memory.",
    ],
    accentColor: "nen-conjurer",
  },
  {
    slug: "biscuit-krueger",
    name: "Biscuit Krueger",
    japaneseName: "ビスケ=クルーガー",
    romaji: "Bisuke Kurūgā",
    tagline: "A Greed Island veteran who trains Gon and Killua into real fighters",
    description:
      "Known as Bisky, this centuries-honed Nen master disguises her true age and appearance behind a childlike Transmuted form. A Greed Island veteran and elite trainer, she takes on Gon and Killua as students, drilling them in fundamentals with a punishing rigor that transforms them from talented amateurs into genuine threats.",
    nenType: "Transmuter",
    abilities: [
      "Elite-level Nen instruction and theory",
      "Powerful full-body Transmutation",
      "Master of the Greed Island game's rules and shortcuts",
    ],
    techniques: [
      {
        name: "Muscle Transmutation",
        description:
          "Bisky can transmute her aura into physical muscle mass, radically transforming her small frame into a towering, powerful bodybuilder form for serious combat.",
      },
    ],
    occupation: ["Hunter", "Nen instructor"],
    affiliations: [{ name: "Hunter Association", slug: "hunter-association" }],
    status: "Alive",
    age: "57 (true age)",
    mangaDebut: "Chapter 116",
    animeDebut: "Episode 40 (2011 series)",
    voiceActors: [
      { language: "Japanese", name: "Chiwa Saito" },
      { language: "English", name: "Cassandra Lee Morris" },
    ],
    relationships: [
      { name: "Gon Freecss", slug: "gon-freecss", relation: "Student" },
      { name: "Killua Zoldyck", slug: "killua-zoldyck", relation: "Student" },
    ],
    trivia: [
      "Bisky maintains a permanently youthful appearance through continuous Transmutation.",
      "She is a veteran Greed Island player and helped design strategies for clearing the game.",
    ],
    accentColor: "nen-transmuter",
  },
];

export function getCharacterBySlug(slug: string): Character | undefined {
  return characters.find((c) => c.slug === slug);
}

export function getFeaturedCharacters(): Character[] {
  return characters.filter((c) => c.featured);
}
