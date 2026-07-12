// OASIS — pilot shell: map list, card list per unlocked map, card detail view.
// Renders against the world-state defined in state.js and the map registry in maps.js.

const OASIS_ALL_CARDS = {
  chronicles: OASIS_CHRONICLES_CARDS
};

let oasisState = oasisLoadState();

function oasisRenderMapList() {
  const el = document.getElementById("map-list");
  el.innerHTML = "";

  OASIS_MAP_UNLOCK_ORDER.forEach((mapId, index) => {
    const map = OASIS_MAP_REGISTRY[mapId];
    const unlocked = oasisState.mapsUnlocked.includes(mapId);
    const progress = oasisState.mapProgress[mapId] || 0;

    const item = document.createElement("button");
    item.className = "map-item" + (unlocked ? " unlocked" : " locked");
    item.disabled = !unlocked;
    item.innerHTML = `
      <span class="map-number">${index + 1}</span>
      <span class="map-name">${map.name}</span>
      <span class="map-progress">${unlocked ? progress + " / " + OASIS_CARDS_PER_MAP : "locked"}</span>
    `;
    item.addEventListener("click", () => oasisRenderCardList(mapId));
    el.appendChild(item);
  });
}

function oasisRenderCardList(mapId) {
  const map = OASIS_MAP_REGISTRY[mapId];
  const cards = OASIS_ALL_CARDS[mapId] || [];
  const el = document.getElementById("card-list");
  const heading = document.getElementById("card-list-heading");

  heading.textContent = `${map.name} — ${map.format}`;
  el.innerHTML = "";

  if (!map.built) {
    el.innerHTML = `<p class="placeholder">Not yet built. This map is scaffolded (unlockable) but has no card content in this pilot.</p>`;
    return;
  }

  if (cards.length === 0) {
    el.innerHTML = `<p class="placeholder">No cards generated yet for this map.</p>`;
    return;
  }

  cards.forEach((card) => {
    const visited = oasisState.cardsVisited.includes(card.id);
    const btn = document.createElement("button");
    btn.className = "card-item" + (visited ? " visited" : "");
    btn.textContent = `[${card.deck.toUpperCase()}] ${card.title}`;
    btn.addEventListener("click", () => oasisRenderCardDetail(card, mapId));
    el.appendChild(btn);
  });
}

function oasisRenderCardDetail(card, mapId) {
  oasisVisitCard(oasisState, card.id, mapId);

  const el = document.getElementById("card-detail");
  el.innerHTML = `
    <h3>${card.title}</h3>
    <pre class="card-content">${card.content}</pre>
  `;

  oasisRenderMapList();
  oasisRenderCardList(mapId);
}

oasisRenderMapList();
document.getElementById("card-list-heading").textContent = "Select a map to begin.";
