const ProjetModel = require("../models/ProjetModel");

class ProjetController {
    static async getAllProjets() {
        const projet = await ProjetModel.find();
        return projet
    }

    static async getOneProjet(id) {
        const projet = await ProjetModel.findById(id);
        return projet
    }

    static async addOneProjet(nouvellesDonnee) {
        const nouvelleprojet = new ProjetModel(nouvellesDonnee);
        await nouvelleprojet.save();
        return nouvelleprojet
    }

    static async modifyProjet(id, nouvellesDonnee) {
        const projetModifie = await ProjetModel.findByIdAndUpdate(id, nouvellesDonnee);
        return projetModifie
    }

    static async deleteAllProjets() {
        await ProjetModel.deleteMany();
        return null
    }

    static async deleteOneProjet(id) {
        const projetSupprime = await ProjetModel.findByIdAndDelete(id);
        return projetSupprime
    }
}

module.exports = ProjetController