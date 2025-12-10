const mongoose = require("mongoose");

// Validation personnalisée pour les tableaux non vides
const arrayMinLength = (val) => val.length > 0;

const gameSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: true,
    trim: true,
  },
  genre: {
    type: [String],
    required: true,
    validate: {
      validator: arrayMinLength,
      message: "Le jeu doit avoir au moins un genre",
    },
  },
  plateforme: {
    type: [String],
    required: true,
    validate: {
      validator: arrayMinLength,
      message: "Le jeu doit avoir au moins une plateforme",
    },
  },
  editeur: {
    type: String,
    trim: true,
  },
  developpeur: {
    type: String,
    trim: true,
  },
  annee_sortie: {
    type: Number,
    min: 1970,
    max: new Date().getFullYear(),
  },
  metacritic_score: {
    type: Number,
    min: 0,
    max: 100,
  },
  temps_jeu_heures: {
    type: Number,
    min: 0,
  },
  termine: {
    type: Boolean,
    default: false,
  },
  est_favori: {
    type: Boolean,
    default: false,
  },
  date_ajout: {
    type: Date,
    default: Date.now,
  },
  date_modification: {
    type: Date,
    default: Date.now,
  },
});

// Hook pre-save pour mettre à jour la date de modification
gameSchema.pre("save", function (next) {
  this.date_modification = Date.now();
  next();
});

const Game = mongoose.model("Game", gameSchema);

module.exports = Game;
