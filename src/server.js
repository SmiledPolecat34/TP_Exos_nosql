/**
 * @swagger
 * components:
 *   schemas:
 *     Game:
 *       type: object
 *       required:
 *         - titre
 *         - genre
 *         - plateforme
 *       properties:
 *         titre:
 *           type: string
 *           example: "The Legend of Zelda"
 *         genre:
 *           type: array
 *           items:
 *             type: string
 *           example: ["Aventure", "Action"]
 *         plateforme:
 *           type: array
 *           items:
 *             type: string
 *           example: ["Nintendo Switch", "Nintendo WiiU"]
 *         editeur:
 *           type: string
 *           example: "Nintendo"
 *         developpeur:
 *           type: string
 *           example: "Nintendo EAD"
 *         annee_sortie:
 *           type: integer
 *           example: 2017
 *         metacritic_score:
 *           type: integer
 *           minimum: 0
 *           maximum: 100
 *           example: 97
 *         temps_jeu_heures:
 *           type: number
 *           example: 120
 *         termine:
 *           type: boolean
 *           example: true
 *         est_favori:
 *           type: boolean
 *           example: true
 *         date_ajout:
 *           type: string
 *           format: date-time
 *           example: "2025-12-10T12:00:00.000Z"
 *         date_modification:
 *           type: string
 *           format: date-time
 *           example: "2025-12-10T12:00:00.000Z"
 */
/**
 * @swagger
 * /api/games:
 *   post:
 *     summary: Créer un jeu
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Game'
 *           example:
 *             titre: "The Legend of Zelda"
 *             genre: ["Aventure", "Action"]
 *             plateforme: ["Nintendo Switch", "Nintendo WiiU"]
 *             editeur: "Nintendo"
 *             developpeur: "Nintendo EAD"
 *             annee_sortie: 2017
 *             metacritic_score: 97
 *             temps_jeu_heures: 120
 *             termine: true
 *             est_favori: true
 *     responses:
 *       201:
 *         description: Jeu créé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Game'
 *             example:
 *               titre: "The Legend of Zelda"
 *               genre: ["Aventure", "Action"]
 *               plateforme: ["Nintendo Switch", "Nintendo WiiU"]
 *               editeur: "Nintendo"
 *               developpeur: "Nintendo EAD"
 *               annee_sortie: 2017
 *               metacritic_score: 97
 *               temps_jeu_heures: 120
 *               termine: true
 *               est_favori: true
 *               date_ajout: "2025-12-10T12:00:00.000Z"
 *               date_modification: "2025-12-10T12:00:00.000Z"
 *       400:
 *         description: Erreur de validation
 */
/**
 * @swagger
 * /api/games:
 *   get:
 *     summary: Lister les jeux
 *     parameters:
 *       - in: query
 *         name: genre
 *         schema:
 *           type: string
 *       - in: query
 *         name: plateforme
 *         schema:
 *           type: string
 *       - in: query
 *         name: termine
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: est_favori
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: Liste des jeux
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Game'
 *             example:
 *               - titre: "The Legend of Zelda"
 *                 genre: ["Aventure", "Action"]
 *                 plateforme: ["Nintendo Switch", "Nintendo WiiU"]
 *                 editeur: "Nintendo"
 *                 developpeur: "Nintendo EAD"
 *                 annee_sortie: 2017
 *                 metacritic_score: 97
 *                 temps_jeu_heures: 120
 *                 termine: true
 *                 est_favori: true
 *                 date_ajout: "2025-12-10T12:00:00.000Z"
 *                 date_modification: "2025-12-10T12:00:00.000Z"
 *       400:
 *         description: Erreur
 */
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const Game = require("./models/Game");

const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
const PORT = 3000;
const MONGODB_URI = "mongodb://localhost:27017/game_collection_db";

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Game Collection API",
      version: "1.0.0",
      description: "API pour gérer une collection de jeux vidéo",
    },
  },
  apis: [path.join(__dirname, "./*.js")], // Documentation dans les fichiers JS
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Connexion à MongoDB
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("Connecté à MongoDB"))
  .catch((err) => console.error("Erreur de connexion MongoDB:", err));

// ==================== ROUTES API ====================

// POST /api/games - Créer un jeu
app.post("/api/games", async (req, res) => {
  try {
    const game = new Game(req.body);
    await game.save();
    res.status(201).json(game);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/games:
 *   post:
 *     summary: Créer un jeu
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Jeu créé
 *       400:
 *         description: Erreur de validation
 */

// GET /api/games - Lister les jeux avec filtres
app.get("/api/games", async (req, res) => {
  try {
    const { genre, plateforme, termine, est_favori } = req.query;
    const filter = {};

    /**
     * @swagger
     * /api/games:
     *   get:
     *     summary: Lister les jeux
     *     parameters:
     *       - in: query
     *         name: genre
     *         schema:
     *           type: string
     *       - in: query
     *         name: plateforme
     *         schema:
     *           type: string
     *       - in: query
     *         name: termine
     *         schema:
     *           type: boolean
     *       - in: query
     *         name: est_favori
     *         schema:
     *           type: boolean
     *     responses:
     *       200:
     *         description: Liste des jeux
     *       400:
     *         description: Erreur
     */

    if (genre) filter.genre = genre;
    if (plateforme) filter.plateforme = plateforme;
    if (termine !== undefined) filter.termine = termine === "true";
    if (est_favori !== undefined) filter.est_favori = est_favori === "true";

    const games = await Game.find(filter).sort({ date_ajout: -1 });
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/games/export - Export JSON (placé avant /:id pour éviter la capture par le paramètre)
app.get("/api/games/export", async (req, res) => {
  try {
    const games = await Game.find();
    res.setHeader("Content-Type", "application/json");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=games_export.json"
    );
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/games/:id - Récupérer un jeu par ID
app.get("/api/games/:id", async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) {
      return res.status(404).json({ error: "Jeu non trouvé" });
    }
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/games/:id - Mettre à jour un jeu
app.put("/api/games/:id", async (req, res) => {
  try {
    req.body.date_modification = Date.now();
    const game = await Game.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!game) {
      return res.status(404).json({ error: "Jeu non trouvé" });
    }
    res.json(game);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/games/:id - Supprimer un jeu
app.delete("/api/games/:id", async (req, res) => {
  try {
    const game = await Game.findByIdAndDelete(req.params.id);
    if (!game) {
      return res.status(404).json({ error: "Jeu non trouvé" });
    }
    res.json({ message: "Jeu supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/games/:id/favorite - Basculer favori
app.post("/api/games/:id/favorite", async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) {
      return res.status(404).json({ error: "Jeu non trouvé" });
    }
    game.est_favori = !game.est_favori;
    game.date_modification = Date.now();
    await game.save();
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/stats - Statistiques globales
app.get("/api/stats", async (req, res) => {
  try {
    const total_jeux = await Game.countDocuments();

    const heuresResult = await Game.aggregate([
      { $group: { _id: null, total: { $sum: "$temps_jeu_heures" } } },
    ]);
    const heures_totales = heuresResult.length > 0 ? heuresResult[0].total : 0;

    const meilleurResult = await Game.find({
      metacritic_score: { $exists: true, $ne: null },
    })
      .sort({ metacritic_score: -1 })
      .limit(1);
    const meilleur_jeu = meilleurResult.length > 0 ? meilleurResult[0] : null;

    res.json({
      total_jeux,
      heures_totales,
      meilleur_jeu,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
