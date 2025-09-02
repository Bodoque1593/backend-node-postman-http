const AdresseModel = require("../models/AdresseModel")

class AdresseController {
    static async getAllAdresses() {
        const adresse = await AdresseModel.find();
        return adresse
    }

    static async getOneAdresse(id) {
        const adresse = await AdresseModel.findById(id);
        return adresse
    }

    static async addOneAdresse(nouvellesDonnee) {
        const nouvelleadresse = new AdresseModel(nouvellesDonnee);
        await nouvelleadresse.save();
        return nouvelleadresse
    }

    static async modifyAdresse(id, nouvellesDonnee) {
        const adresseModifie = await AdresseModel.findByIdAndUpdate(id, nouvellesDonnee);
        return adresseModifie
    }

    static async deleteAllAdresses() {
        await AdresseModel.deleteMany();
        return null
    }

    static async deleteOneAdresse(id) {
        const adresseSupprime = await AdresseModel.findByIdAndDelete(id);
        return adresseSupprime
    }
}

module.exports = AdresseController