const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});

app.post('/webhook', async (req, res) => {
    const { symbol, side, quantity, price } = req.body;

    if (!symbol || typeof symbol !== 'string' || symbol.trim() === '') {
        return res.status(400).json({ error: "Invalid or missing symbol" });
    }
    if (side !== 'BUY' && side !== 'SELL') {
        return res.status(400).json({ error: "Side must be exactly 'BUY' or 'SELL'" });
    }
    if (!quantity || typeof quantity !== 'number' || quantity <= 0) {
        return res.status(400).json({ error: "Quantity must be a positive number" });
    }
    if (!price || typeof price !== 'number' || price <= 0) {
        return res.status(400).json({ error: "Price must be a positive number" });
    }

    try {
        const query = 'INSERT INTO trades (symbol, side, quantity, price) VALUES (?, ?, ?, ?)';
        await pool.execute(query, [symbol.toUpperCase().trim(), side, quantity, price]);
        return res.status(201).json({ message: "Trade alert recorded successfully" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal Database execution breakdown" });
    }
});

app.get('/trades', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM trades ORDER BY created_at DESC');
        return res.json(rows);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal Database query execution failure" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server execution processing live on port ${PORT}`));