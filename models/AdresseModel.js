const mongoose = require('mongoose');

const AdresseSchema = new mongoose.Schema({
    pays: { type: String, required: true },
    province: { type: String, required: true },
    ville: { type: String, required: true },
    voie: { type: String, required: true },
    numero: { type: String, required: true },
    Entreprise: { type: mongoose.Schema.Types.ObjectId, ref: 'Entreprise' }
});

const AdresseModel = mongoose.model('Adresse', AdresseSchema);
module.exports = AdresseModel