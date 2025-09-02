const EntrepriseModel = require("../models/EntrepriseModel")

class EntrepriseController {
    static async getAllEntreprises() {
        const entreprise = await EntrepriseModel.find();
        return entreprise
    }

    static async getOneEntreprise(id) {
        const entreprise = await EntrepriseModel.findById(id);
        return entreprise
    }

    static async addOneEntreprise(nouvellesDonnee) {
        const nouvelleentreprise = new EntrepriseModel(nouvellesDonnee);
        await nouvelleentreprise.save();
        return nouvelleentreprise
    }

    static async modifyEntreprise(id, nouvellesDonnee) {
        const entrepriseModifie = await EntrepriseModel.findByIdAndUpdate(id, nouvellesDonnee);
        return entrepriseModifie
    }

    static async deleteAllEntreprises() {
        await EntrepriseModel.deleteMany();
        return null
    }

    static async deleteOneentreprise(id) {
        const entrepriseSupprime = await EntrepriseModel.findByIdAndDelete(id);
        return entrepriseSupprime
    }
}

module.exports = EntrepriseController