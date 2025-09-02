const DeveloppeurModel = require("../models/DeveloppeurModel")

class DeveloppeurController {
    static async getAllDeveloppeurs() {
        const developpeur = await DeveloppeurModel.find();
        return developpeur
    }

    static async getOneDeveloppeur(id) {
        const developpeur = await DeveloppeurModel.findById(id);
        return developpeur
    }

    static async addOneDeveloppeur(nouvellesDonnee) {
        const nouvelledeveloppeur = new DeveloppeurModel(nouvellesDonnee);
        await nouvelledeveloppeur.save();
        return nouvelledeveloppeur
    }

    static async modifyDeveloppeur(id, nouvellesDonnee) {
        const developpeurModifie = await DeveloppeurModel.findByIdAndUpdate(id, nouvellesDonnee);
        return developpeurModifie
    }
    static async deleteAllDeveloppeur() {
        await DeveloppeurModel.deleteMany();
        return null
    }

    static async deleteOneDeveloppeur(id) {
        const developpeurSupprime = await DeveloppeurModel.findByIdAndDelete(id);
        return developpeurSupprime
    }
}

module.exports = DeveloppeurController