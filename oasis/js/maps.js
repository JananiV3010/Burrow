// Fixed sequential map unlock order (spec §2.3) — do not reorder without
// syncing against the physical game per the spec's [SYNC FROM PHYSICAL GAME] note.
const OASIS_MAP_UNLOCK_ORDER = [
  "chronicles",
  "research_file",
  "dispatches",
  "transit_holds",
  "whispers_of_the_court",
  "the_ledger",
  "correspondence",
  "the_vault",
  "registry_of_curses",
  "the_ground",
  "nights_of_secrets",
  "last_words"
];

// Map format registry (spec §3.2) — one fixed voice/format per map, never blended.
// `cardPrefix` is only assigned for maps whose card ids are confirmed by the spec
// or built in this pilot; it is intentionally left null elsewhere rather than
// inventing canon prefixes for unbuilt maps.
const OASIS_MAP_REGISTRY = {
  chronicles: {
    name: "The Chronicles",
    format: "Newspaper articles",
    cardPrefix: "C1",
    built: true
  },
  research_file: {
    name: "The Research File",
    format: "Research documents (Meera & Aditi)",
    cardPrefix: "P1",
    built: false
  },
  dispatches: {
    name: "The Dispatches",
    format: "Intercepted spy dispatches (Yara), embedded riddles",
    cardPrefix: null,
    built: false
  },
  transit_holds: {
    name: "What the Transit Holds",
    format: "Verse poetry, Transit's own voice",
    cardPrefix: null,
    built: false
  },
  whispers_of_the_court: {
    name: "Whispers of the Court",
    format: "Overheard conversation transcripts",
    cardPrefix: null,
    built: false
  },
  the_ledger: {
    name: "The Ledger",
    format: "Liora's legal case file",
    cardPrefix: null,
    built: false
  },
  correspondence: {
    name: "Correspondence",
    format: "Letters between characters, each opening with a distinct greeting specific to the sender/recipient relationship",
    cardPrefix: null,
    built: false
  },
  the_vault: {
    name: "The Vault",
    format: "Liora's narrated observations of the vault",
    cardPrefix: null,
    built: false
  },
  registry_of_curses: {
    name: "The Registry of Curses",
    format: "Archaic legal language",
    cardPrefix: null,
    built: false
  },
  the_ground: {
    name: "The Ground",
    format: "Omniscient-narrator voice (soil's memory)",
    cardPrefix: null,
    built: false
  },
  nights_of_secrets: {
    name: "The Nights of Secrets",
    format: "Image-only, nine paintings — no text content, asset pipeline only",
    cardPrefix: null,
    built: false
  },
  last_words: {
    name: "Last Words",
    format: "Nine social documents (obituary, anniversary letter, birthday card, etc.)",
    cardPrefix: null,
    built: false
  }
};

const OASIS_CARDS_PER_MAP = 9;
