
const express = require('express');
const { MongoClient } = require('mongodb');
var cors = require('cors')
const app = express();
const port = 3000;
require('dotenv').config()
app.use(express.json());
app.use(cors())

const url = process.env.MONGODB_URI;
const client = new MongoClient(url);

const dbName = 'PassOP';

async function main() {
    await client.connect();
    console.log('Connected successfully to server');

    // Define database and collection once
    const db = client.db(dbName);
    const collection = db.collection('passwords');

    // GET API - Fetch all passwords
    app.get('/', async (req, res) => {
        try {
            const password_array = await collection.find({}).toArray();
            res.json(password_array);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // POST API - Insert password
    app.post('/', async (req, res) => {
        try {
            const content = req.body;

            const result = await collection.insertOne(content);

            res.status(201).json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });
    app.delete('/', async (req, res) => {
        try {
            const id = req.body;

            const result = await collection.deleteOne(id);

            res.status(201).json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

main().catch(console.error);
