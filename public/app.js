// API Base URL
const API_URL = "http://localhost:3000/api";

// État global
let allGames = [];
let currentGameId = null;

// Éléments DOM
const gamesList = document.getElementById("gamesList");
const gameModal = document.getElementById("gameModal");
const gameForm = document.getElementById("gameForm");
const btnAddGame = document.getElementById("btnAddGame");
const btnCancel = document.getElementById("btnCancel");
const btnExport = document.getElementById("btnExport");
const closeModal = document.querySelector(".close");
const genreSelect = document.getElementById("genre");
const plateformeSelect = document.getElementById("plateforme");

// Filtres
const searchInput = document.getElementById("searchInput");
const filterGenre = document.getElementById("filterGenre");
const filterPlateforme = document.getElementById("filterPlateforme");
const filterTermine = document.getElementById("filterTermine");
const filterFavori = document.getElementById("filterFavori");

// Statistiques
const statTotalJeux = document.getElementById("statTotalJeux");
const statHeures = document.getElementById("statHeures");
const statMeilleurJeu = document.getElementById("statMeilleurJeu");

// ==================== INITIALISATION ====================

document.addEventListener("DOMContentLoaded", () => {
  loadGames();
  loadStats();
  setupEventListeners();
});

function setupEventListeners() {
  btnAddGame.addEventListener("click", openAddModal);
  btnCancel.addEventListener("click", closeModalHandler);
  closeModal.addEventListener("click", closeModalHandler);
  btnExport.addEventListener("click", exportData);
  gameForm.addEventListener("submit", handleFormSubmit);

  // Filtres
  searchInput.addEventListener("input", applyFilters);
  filterGenre.addEventListener("change", applyFilters);
  filterPlateforme.addEventListener("change", applyFilters);
  filterTermine.addEventListener("change", applyFilters);
  filterFavori.addEventListener("change", applyFilters);

  // Fermer modale en cliquant à l'extérieur
  window.addEventListener("click", (e) => {
    if (e.target === gameModal) {
      closeModalHandler();
    }
  });
}

// ==================== API CALLS ====================

async function loadGames() {
  try {
    const response = await fetch(`${API_URL}/games`);
    if (!response.ok) throw new Error("Erreur lors du chargement des jeux");
    allGames = await response.json();
    renderGames(allGames);
  } catch (error) {
    console.error("Erreur:", error);
    alert("Impossible de charger les jeux");
  }
}

async function loadStats() {
  try {
    const response = await fetch(`${API_URL}/stats`);
    if (!response.ok) throw new Error("Erreur lors du chargement des stats");
    const stats = await response.json();

    statTotalJeux.textContent = stats.total_jeux;
    statHeures.textContent = `${stats.heures_totales || 0}h`;
    statMeilleurJeu.textContent = stats.meilleur_jeu
      ? `${stats.meilleur_jeu.titre} (${stats.meilleur_jeu.metacritic_score})`
      : "-";
  } catch (error) {
    console.error("Erreur:", error);
  }
}

async function createGame(gameData) {
  try {
    const response = await fetch(`${API_URL}/games`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(gameData),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erreur lors de la création");
    }
    return await response.json();
  } catch (error) {
    console.error("Erreur:", error);
    alert(error.message);
    throw error;
  }
}

async function updateGame(id, gameData) {
  try {
    const response = await fetch(`${API_URL}/games/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(gameData),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erreur lors de la mise à jour");
    }
    return await response.json();
  } catch (error) {
    console.error("Erreur:", error);
    alert(error.message);
    throw error;
  }
}

async function deleteGame(id) {
  if (!confirm("Êtes-vous sûr de vouloir supprimer ce jeu ?")) return;

  try {
    const response = await fetch(`${API_URL}/games/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Erreur lors de la suppression");
    loadGames();
    loadStats();
  } catch (error) {
    console.error("Erreur:", error);
    alert("Impossible de supprimer le jeu");
  }
}

async function toggleFavorite(id) {
  try {
    const response = await fetch(`${API_URL}/games/${id}/favorite`, {
      method: "POST",
    });
    if (!response.ok) throw new Error("Erreur lors de la mise à jour");
    loadGames();
  } catch (error) {
    console.error("Erreur:", error);
    alert("Impossible de mettre à jour le favori");
  }
}

async function exportData() {
  try {
    const response = await fetch(`${API_URL}/games/export`);
    if (!response.ok) throw new Error("Erreur lors de l'export");
    const data = await response.json();

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `games_export_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Erreur:", error);
    alert("Impossible d'exporter les données");
  }
}

// ==================== RENDER ====================

function renderGames(games) {
  if (games.length === 0) {
    gamesList.innerHTML =
      '<p style="text-align: center; color: var(--text-muted); grid-column: 1/-1;">Aucun jeu trouvé. Ajoutez votre premier jeu !</p>';
    return;
  }

  gamesList.innerHTML = games.map((game) => createGameCard(game)).join("");
}

function createGameCard(game) {
  const favoriteClass = game.est_favori ? "favorite" : "";
  const favoriteIcon = game.est_favori ? "⭐" : "☆";

  return `
        <div class="game-card ${favoriteClass}">
            <div class="game-header">
                <div>
                    <h3 class="game-title">${game.titre}</h3>
                    ${game.termine ? '<span class="badge completed">✓ Terminé</span>' : ""}
                    ${game.metacritic_score ? `<span class="badge score">${game.metacritic_score}/100</span>` : ""}
                </div>
                <span class="favorite-icon" onclick="toggleFavorite('${game._id}')">${favoriteIcon}</span>
            </div>
            
            <div class="game-tags">
                ${game.genre.map((g) => `<span class="tag">${g}</span>`).join("")}
                ${game.plateforme.map((p) => `<span class="tag platform">${p}</span>`).join("")}
            </div>
            
            <div class="game-info">
                ${game.editeur ? `<div class="info-row"><span class="info-label">Éditeur:</span><span class="info-value">${game.editeur}</span></div>` : ""}
                ${game.developpeur ? `<div class="info-row"><span class="info-label">Développeur:</span><span class="info-value">${game.developpeur}</span></div>` : ""}
                ${game.annee_sortie ? `<div class="info-row"><span class="info-label">Année:</span><span class="info-value">${game.annee_sortie}</span></div>` : ""}
                ${game.temps_jeu_heures ? `<div class="info-row"><span class="info-label">Temps de jeu:</span><span class="info-value">${game.temps_jeu_heures}h</span></div>` : ""}
            </div>
            
            <div class="game-actions">
                <button class="btn btn-primary" onclick="openEditModal('${game._id}')">Éditer</button>
                <button class="btn btn-danger" onclick="deleteGame('${game._id}')">Supprimer</button>
            </div>
        </div>
    `;
}

// ==================== MODALE ====================

function openAddModal() {
  currentGameId = null;
  document.getElementById("modalTitle").textContent = "Ajouter un jeu";
  gameForm.reset();
  gameModal.classList.add("active");
}

async function openEditModal(id) {
  currentGameId = id;
  document.getElementById("modalTitle").textContent = "Éditer le jeu";

  const game = allGames.find((g) => g._id === id);
  if (!game) return;

  document.getElementById("gameId").value = game._id;
  document.getElementById("titre").value = game.titre;
  setSelectedOptions(genreSelect, game.genre);
  setSelectedOptions(plateformeSelect, game.plateforme);
  document.getElementById("editeur").value = game.editeur || "";
  document.getElementById("developpeur").value = game.developpeur || "";
  document.getElementById("annee_sortie").value = game.annee_sortie || "";
  document.getElementById("metacritic_score").value =
    game.metacritic_score || "";
  document.getElementById("temps_jeu_heures").value =
    game.temps_jeu_heures || "";
  document.getElementById("termine").checked = game.termine;
  document.getElementById("est_favori").checked = game.est_favori;

  gameModal.classList.add("active");
}

function closeModalHandler() {
  gameModal.classList.remove("active");
  gameForm.reset();
  currentGameId = null;
}

// ==================== FORMULAIRE ====================

async function handleFormSubmit(e) {
  e.preventDefault();

  const gameData = {
    titre: document.getElementById("titre").value.trim(),
    genre: getSelectedValues(genreSelect),
    plateforme: getSelectedValues(plateformeSelect),
    editeur: document.getElementById("editeur").value.trim(),
    developpeur: document.getElementById("developpeur").value.trim(),
    annee_sortie: document.getElementById("annee_sortie").value
      ? parseInt(document.getElementById("annee_sortie").value)
      : undefined,
    metacritic_score: document.getElementById("metacritic_score").value
      ? parseInt(document.getElementById("metacritic_score").value)
      : undefined,
    temps_jeu_heures: document.getElementById("temps_jeu_heures").value
      ? parseFloat(document.getElementById("temps_jeu_heures").value)
      : undefined,
    termine: document.getElementById("termine").checked,
    est_favori: document.getElementById("est_favori").checked,
  };

  // Supprimer les propriétés undefined
  Object.keys(gameData).forEach(
    (key) => gameData[key] === undefined && delete gameData[key]
  );

  try {
    if (currentGameId) {
      await updateGame(currentGameId, gameData);
    } else {
      await createGame(gameData);
    }
    closeModalHandler();
    loadGames();
    loadStats();
  } catch (error) {
    // L'erreur est déjà gérée dans les fonctions API
  }
}

// ==================== FILTRES ====================

function applyFilters() {
  const searchTerm = searchInput.value.toLowerCase();
  const genreFilter = filterGenre.value;
  const plateformeFilter = filterPlateforme.value;
  const termineFilter = filterTermine.value;
  const favoriFilter = filterFavori.value;

  let filtered = allGames.filter((game) => {
    const matchSearch =
      !searchTerm || game.titre.toLowerCase().includes(searchTerm);
    const matchGenre = !genreFilter || game.genre.includes(genreFilter);
    const matchPlateforme =
      !plateformeFilter || game.plateforme.includes(plateformeFilter);
    const matchTermine =
      !termineFilter || game.termine.toString() === termineFilter;
    const matchFavori =
      !favoriFilter || game.est_favori.toString() === favoriFilter;

    return (
      matchSearch &&
      matchGenre &&
      matchPlateforme &&
      matchTermine &&
      matchFavori
    );
  });

  renderGames(filtered);
}

// ==================== UTILITAIRES FORM ====================

function getSelectedValues(selectEl) {
  return Array.from(selectEl.selectedOptions)
    .map((opt) => opt.value)
    .filter(Boolean);
}

function setSelectedOptions(selectEl, values) {
  if (!Array.isArray(values)) return;

  const existing = new Set(Array.from(selectEl.options).map((o) => o.value));
  values
    .filter((v) => v && !existing.has(v))
    .forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v;
      opt.textContent = v;
      selectEl.appendChild(opt);
    });

  Array.from(selectEl.options).forEach((opt) => {
    opt.selected = values.includes(opt.value);
  });
}
