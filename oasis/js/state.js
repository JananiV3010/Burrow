// OASIS world-state / save system (spec §2.1)
// Single source of truth for unlocked maps, revealed flags, and map progress.
// Persisted to localStorage as the sole storage mechanism (single-player, browser game).

const OASIS_SAVE_KEY = "oasis_save_v1";

// Facts gated per spec §5 — must stay false until their reveal conditions are met
// by later maps/cards not yet built in this pilot.
const OASIS_DEFAULT_STATE = {
  cardsVisited: [],
  mapsUnlocked: ["chronicles"],
  mapProgress: {},
  flagsRevealed: {
    magmura_kills_traffer: false,
    tarek_witnessed_murder: false,
    sage_officiated_wedding: false,
    zehn_role_in_magmura_death: false,
    meera_true_identity: false
  },
  currentUnlockableMaps: [],
  reckoningState: "locked" // Hard stop (spec §6.4) — never set programmatically beyond this.
};

const OASIS_UNLOCK_THRESHOLD = 6; // "roughly 6-7 of the 9 cards" per spec §2.2

function oasisLoadState() {
  const raw = localStorage.getItem(OASIS_SAVE_KEY);
  if (!raw) {
    return structuredClone(OASIS_DEFAULT_STATE);
  }
  try {
    const parsed = JSON.parse(raw);
    // Merge onto defaults so a save from an earlier schema version still loads.
    return {
      ...structuredClone(OASIS_DEFAULT_STATE),
      ...parsed,
      flagsRevealed: {
        ...structuredClone(OASIS_DEFAULT_STATE.flagsRevealed),
        ...(parsed.flagsRevealed || {})
      }
    };
  } catch (e) {
    console.error("OASIS save data was corrupt; starting a fresh state.", e);
    return structuredClone(OASIS_DEFAULT_STATE);
  }
}

function oasisSaveState(state) {
  localStorage.setItem(OASIS_SAVE_KEY, JSON.stringify(state));
}

// Card ids follow "<mapPrefix><mapNumber>.<locationNumber>" for the Lore card
// (e.g. "C1.4") and the same id with a "co" suffix for the paired Confession
// card (e.g. "C1.4co"), per the worked example in spec §2.1.
function oasisLocationKeyFromCardId(cardId) {
  return cardId.replace(/co$/, "");
}

function oasisVisitCard(state, cardId, mapId) {
  if (!state.cardsVisited.includes(cardId)) {
    state.cardsVisited.push(cardId);
  }

  const locationKey = oasisLocationKeyFromCardId(cardId);
  const visitedLocations = new Set(
    state.cardsVisited
      .filter((id) => oasisMapIdForCardId(id) === mapId)
      .map(oasisLocationKeyFromCardId)
  );
  state.mapProgress[mapId] = visitedLocations.size;

  oasisCheckUnlocks(state);
  oasisSaveState(state);
  return state;
}

function oasisMapIdForCardId(cardId) {
  const prefix = cardId.match(/^[A-Za-z]+/)?.[0];
  return Object.keys(OASIS_MAP_REGISTRY).find(
    (mapId) => OASIS_MAP_REGISTRY[mapId].cardPrefix === prefix
  );
}

// Map unlock rule (spec §2.2): a new map unlocks once the player has visited
// roughly 6-7 of the 9 locations in the currently active map(s). Nothing already
// unlocked or visited is ever locked back up — skipped cards stay reachable.
function oasisCheckUnlocks(state) {
  state.currentUnlockableMaps = [];

  for (const mapId of state.mapsUnlocked) {
    const progress = state.mapProgress[mapId] || 0;
    if (progress < OASIS_UNLOCK_THRESHOLD) continue;

    const currentIndex = OASIS_MAP_UNLOCK_ORDER.indexOf(mapId);
    const nextMapId = OASIS_MAP_UNLOCK_ORDER[currentIndex + 1];
    if (!nextMapId) continue;

    if (!state.mapsUnlocked.includes(nextMapId)) {
      state.mapsUnlocked.push(nextMapId);
    }
  }

  return state;
}

function oasisRevealFlag(state, flagKey) {
  if (!(flagKey in state.flagsRevealed)) {
    throw new Error(`Unknown flag: ${flagKey}`);
  }
  state.flagsRevealed[flagKey] = true;
  oasisSaveState(state);
  return state;
}
