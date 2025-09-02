const mongoose = require('mongoose');

const ProjetSchema = new mongoose.Schema({
    titre: { type: String, required: true },
    progres: { type: String, required: true },
    deadline: { type: String, required: true },
    developpeurs:[{type: mongoose.Schema.Types.ObjectId, ref: 'Developpeur' }],

});
const ProjetModel = mongoose.model('Projet', ProjetSchema);
module.exports = ProjetModel