const express = require('express')
const DeveloppeurController = require("../controllers/DeveloppeurController")

const DeveloppeurRouter = express.Router()

DeveloppeurRouter.get('/Developpeurs', async (req, res) => {
    try {
        const Developpeur = await DeveloppeurController.getAllDeveloppeurs()
        res.status(200).send(Developpeur);
    } catch (err) {
        res.status(500).send('Erreur serveur.');
    }
    });
    
    DeveloppeurRouter.get('/Developpeurs/:id', async (req, res) => {
    try {
        const Developpeur = await DeveloppeurController.getOneDeveloppeur(req.params.id);
        if (!Developpeur) {
            res.status(404).send("Developpeur non trouvé.");
        }
        res.status(200).send(Developpeur);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

DeveloppeurRouter.post('/Developpeur', async (req, res) => {
    
    const nom = req.body.nom
    const prenom = req.body.prenom
    const code = req.body.code
    const anciennete = req.body.anciennete
    const projet = req.body.numero
    const entreprise = req.body.entreprise

    if (!nom|| !prenom) {
       return res.status(400).send("Données incomplètes.");
    }

    try {
        const nouveaudevelopper= await DeveloppeurController.addOneDeveloppeur(req.body)
        res.status(201).send(nouveaudevelopper);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});


DeveloppeurRouter.put('/Developpeurs/:id', async (req, res) => {
    try {
        
        const nom = req.body.nom
        const prenom = req.body.prenom
        const code = req.body.code
        const anciennete = req.body.anciennete
        const projet = req.body.numero
        const entreprise = req.body.entreprise
    

        if (!nom) {
            return res.status(400).send("Données incomplètes.");
        }

        const developpeur = await DeveloppeurController.modifyDeveloppeur(req.params.id, req.body);
        
        if (!developpeur) {
            return res.status(404).send("Developpeur non trouvé.");
        }
        
        
        res.status(200).send(developpeur);
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

// DELETE /developpeurx : Supprime tous les developpeurx
DeveloppeurRouter.delete('/Developpeurs', async (req, res) => {
    try {
        await DeveloppeurController.deleteAllDeveloppeur();
        res.status(204).send();
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

// DELETE /developpeurx/:id : Supprime un developpeur par son ID
DeveloppeurRouter.delete('/Developpeurs/:id', async (req, res) => {
    try {
        const Developpeur = await DeveloppeurController.deleteOneDeveloppeur(req.params.id);
        if (!Developpeur) {
            return res.status(404).send("Developpeur  non trouvé.");
        }
        res.status(204).send();
    } catch (err) {
        res.status(500).send("Erreur serveur.");
    }
});

module.exports = DeveloppeurRouter