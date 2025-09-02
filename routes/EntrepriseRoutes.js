const express = require('express')
const EntrepriseController = require("../controllers/EntrepriseController")

const EntrepriseRouter = express.Router()

EntrepriseRouter.get('/Entreprises', async (req, res) => {
    try {
        const Entreprise = await EntrepriseController.getAllEntreprises()
        res.status(200).send(Entreprise);
    } catch (err) {
        res.status(500).send('Erreur serveur.');
    }
    });
    
EntrepriseRouter.get('/Entreprises/:id', async (req, res) => {
    try {
        const Entreprise = await EntrepriseController.getOneEntreprise(req.params.id);
        if (!Entreprise) {
            res.status(404).send("entreprise non trouvé.");
        }
        res.status(200).send(Entreprise);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

EntrepriseRouter.post('/Entreprise', async (req, res) => {
    
    const nom = req.body.nom
    const dateCreation = req.body.dateCreation
    const adresse = req.body.adresse
    const developpeur = req.body.developpeur
    const projet = req.body.projet


    if (!dateCreation|| !nom) {
       return res.status(400).send("Données incomplètes.");
    }

    try {
        const nouvelleEntreprise = await EntrepriseController.addOneEntreprise(req.body)
        res.status(201).send(nouvelleEntreprise);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});


EntrepriseRouter.put('/Entreprises/:id', async (req, res) => {
    try {
        
        const nom = req.body.nom
        const date = req.body.date
        const adresse = req.body.adresse
        const developpeur = req.body.developpeur
        const projet = req.body.projet

        if (!nom &&!date && !adresse) {
            return res.status(400).send("Données incomplètes.");
        }

        const Entreprise = await EntrepriseController.modifyEntreprise(req.params.id, req.body);
        
        if (!Entreprise) {
            return res.status(404).send("entreprise non trouvé.");
        }
        
        
        res.status(200).send(Entreprise);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

// DELETE /entreprisex : Supprime tous les entreprisex
EntrepriseRouter.delete('/Entreprises', async (req, res) => {
    try {
        await EntrepriseController.deleteAllEntreprises();
        res.status(204).send();
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

// DELETE /entreprisex/:id : Supprime un entreprise par son ID
EntrepriseRouter.delete('/Entreprises/:id', async (req, res) => {
    try {
        const Entreprise = await EntrepriseController.deleteOneentreprise(req.params.id);
        if (!Entreprise) {
            return res.status(404).send("entreprise non trouvé.");
        }
        res.status(204).send();
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

module.exports = EntrepriseRouter