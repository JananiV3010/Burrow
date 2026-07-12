// The Chronicles (Map 1) — newspaper-article format (spec §3.2).
// PILOT SAMPLE — location 1 of 9 only. DRAFT PENDING REVIEW.
// Remaining 8 Lore/Confession pairs are intentionally not yet generated
// (spec: "Within the pilot" — one sample pair first, then stop for approval).

const OASIS_CHRONICLES_CARDS = [
  {
    id: "C1.1",
    map: "chronicles",
    deck: "lore",
    title: "THE OASIS CHRONICLE — \"Gardener Traffer Still Unaccounted For; Court Asks Patience of the Quarter\"",
    format: "newspaper_article",
    content:
      "THE OASIS CHRONICLE\nThird Bloom, Year of the Still Water\n\n" +
      "GARDENER TRAFFER STILL UNACCOUNTED FOR; COURT ASKS PATIENCE OF THE QUARTER\n" +
      "By Staff Correspondent\n\n" +
      "Eleven days have passed since Traffer, keeper of the court gardens, was last seen tending the flowering beds along the eastern wall. Officials confirm no trace of him has surfaced since, despite searches of the orchard paths, the lower terraces, and the canal-side groves he tended for going on twenty years.\n\n" +
      "\"We ask the Quarter for patience, not alarm,\" said a court steward speaking on behalf of the household. \"Traffer knows these gardens better than any living soul. If he can be found, he will be found.\"\n\n" +
      "Neighbors describe Traffer as a quiet man, more at ease among roses than among people, who kept to a fixed rhythm of dawn watering and dusk pruning that never once varied in memory. That such a man should simply not appear on his rounds has unsettled even those who did not know him well.\n\n" +
      "The court has declined to say whether it suspects misadventure, illness, or something else entirely. Until word comes, the eastern beds go untended, and the Quarter is left to wonder aloud what could unmake a man so certain of his own garden.",
    unlockCondition: null,
    revealsFlags: [],
    requiresFlags: []
  },
  {
    id: "C1.1co",
    map: "chronicles",
    deck: "confession",
    title: "Confession — left folded beneath a loose stone in the canal wall",
    format: "confession_fragment",
    content:
      "I have started counting the ways morning arrives before I let myself rise: first the gray, then the gold at the rim of it, then the birds, who do not care that I am not ready.\n\n" +
      "I asked the water today if it remembers being anything else. It didn't answer. It never does, and still I ask, because some habits are older than sense.\n\n" +
      "If you found this before I meant you to, keep it anyway. Some things are better held by strangers than left folded in the dark.",
    unlockCondition: null,
    revealsFlags: [],
    requiresFlags: []
  }
];
