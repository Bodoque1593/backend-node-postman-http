const express = require('express')
const ProjetController = require("../controllers/ProjetController")

const ProjetRouter = express.Router()

ProjetRouter.get('/Projets', async (req, res) => {
    try {
        const Projet = await ProjetController.getAllProjets()
        res.status(200).send(Projet);
    } catch (err) {
        res.status(500).send('Erreur serveur.');
    }
    });
    
ProjetRouter.get('/Projets/:id', async (req, res) => {
    try {
        const Projet= await ProjetController.getOneProjet(req.params.id);
        if (!Projet) {
            res.status(404).send("projet non trouvé.");
        }
        res.status(200).send(Projet);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

ProjetRouter.post('/Projet', async (req, res) => {
    
    const titre = req.body.titre
    const progres = req.body.progres
    const deadline = req.body.deadline
    const developpeurs = req.body.developpeurs
    
    if (!titre|| !progres) {
       return res.status(400).send("Données incomplètes.");
    }

    try {
        const nouveauprojet = await ProjetController.addOneProjet(req.body)
        res.status(201).send(nouveauprojet);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});


ProjetRouter.put('/Projets/:id', async (req, res) => {
    try {
        
        const titre = req.body.titre
        const progres = req.body.progres
        const deadline = req.body.deadline
        const developpeurs = req.body.developpeurs

        if (!titre) {
            return res.status(400).send("Données incomplètes.");
        }

        const Projet= await ProjetController.modifyProjet(req.params.id, req.body);
        
        if (!Projet) {
            return res.status(404).send("projet non trouvé.");
        }
        
        
        res.status(200).send(Projet);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

// DELETE /projetx : Supprime tous les projetx
ProjetRouter.delete('/Projets', async (req, res) => {
    try {
        await ProjetController.deleteAllProjets();
        res.status(204).send();
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

// DELETE /projetx/:id : Supprime un projet par son ID
ProjetRouter.delete('/Projets/:id', async (req, res) => {
    try {
        const Projet = await ProjetController.deleteOneProjet(req.params.id);
        if (!Projet) {
            return res.status(404).send("projet non trouvé.");
        }
        res.status(204).send();
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

module.exports = ProjetRouter