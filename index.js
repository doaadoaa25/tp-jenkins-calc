const express = require('express');
const app = express();

// Route pour l'addition
app.get('/add/:a/:b', (req, res) => {
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);
    res.status(200).json({ result: a + b });
});

// Route pour la division..
app.get('/divide/:a/:b', (req, res) => {
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);
    if (b === 0) {
        return res.status(400).json({ error: "Division by zero" });
    }
    res.status(200).json({ result: a / b });
});

module.exports = app; // On exporte l'app pour le fichier serveur.js et pour les tests