const mongoose = require('mongoose');

const DeveloppeurSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    code: { type: Number, required: true },
    anciennete: { type: String, required: true },
    projets: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Projet' }],
});

const DeveloppeurModel = mongoose.model('Developpeur', DeveloppeurSchema);
module.exports = DeveloppeurModel
