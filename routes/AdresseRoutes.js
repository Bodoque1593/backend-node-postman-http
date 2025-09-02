const express = require('express')
const AdresseController = require("../controllers/AdresseController")

const AdresseRouter = express.Router()

AdresseRouter.get('/Adresses', async (req, res) => {
    try {
        const Adresse = await AdresseController.getAllAdresses()
        res.status(200).send(Adresse);
    } catch (err) {
        res.status(500).send('Erreur serveur.');
    }
    });

AdresseRouter.get('/Adresses/:id', async (req, res) => {
    try {
        const Adresse = await AdresseController.getOneAdresse(req.params.id);
        if (!Adresse) {
            res.status(404).send("adresse non trouvé.");
        }
        res.status(200).send(Adresse);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

AdresseRouter.post('/Adresse', async (req, res) => {
    
    const pays = req.body.pays
    const province = req.body.province
    const ville = req.body.ville
    const voie = req.body.voie
    const numero = req.body.numero
    const entreprise = req.body.entreprise

    if (!ville|| !pays) {
       return res.status(400).send("Données incomplètes.");
    }

    try {
        const nouvelleAdresse = await AdresseController.addOneAdresse(req.body)
        res.status(201).send(nouvelleAdresse);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});


AdresseRouter.put('/Adresses/:id', async (req, res) => {
    try {
        
        const pays = req.body.pays
    const province = req.body.province
    const ville = req.body.ville
    const voie = req.body.voie
    const numero = req.body.numero
    const entreprise = req.body.entreprise

        if (!numero && !pays && !ville) {
            return res.status(400).send("Données incomplètes.");
        }

        const Adresse = await AdresseController.modifyAdresse(req.params.id, req.body);
        
        if (!Adresse) {
            return res.status(404).send("Adresse non trouvé.");
        }
        
        
        res.status(200).send(Adresse);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

// DELETE /adressex : Supprime tous les adressex
AdresseRouter.delete('/Adresses', async (req, res) => {
    try {
        await AdresseController.deleteAllAdresses();
        res.status(204).send();
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

// DELETE /adressex/:id : Supprime un adresse par son ID
AdresseRouter.delete('/Adresses/:id', async (req, res) => {
    try {
        const Adresse = await AdresseController.deleteOneAdresse(req.params.id);
        if (!Adresse) {
            return res.status(404).send("adresse non trouvé.");
        }
        res.status(204).send();
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

module.exports = AdresseRouter