const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let logs = [];

app.post('/log', (req, res) => {
    const { key, timestamp } = req.body;
    logs.push({ key, timestamp });

    console.log("Reçu :", key);
    res.status(200).json({ status: "OK" });
});

app.get('/logs', (req, res) => {
    res.json(logs);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Serveur démarré");
});
