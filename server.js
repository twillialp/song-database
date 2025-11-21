const express = require('express');
const morgan = require('morgan');

require('dotenv').config();

const { MongoClient } = require('mongodb');

const uri = process.env.MONGO_URI;

const client = new MongoClient(uri);

async function run() {
    try {
        await client.connect();
        await client.db("rtt-54").command({ ping: 1 });
        console.log("Connected successfully to MongoDB!");
    } finally {
    }
}

run().catch(console.dir);

const PORT = process.env.PORT || 4000;

const app = express();

app.use(morgan('dev'));
app.use(express.json());

app.use('/api/user', require('./routes/userRoutes'));

app.get('/api/songs', async (req, res) =>{
    try{
        const cursor = client.db('rtt-54').collection('songs').find({});
        const results = await cursor.toArray();
        res.json(results);
    }catch (error){
            console.error(error);
    }
})

app.get('/', (req, res) => {
    res.send('Welcome to my API!');
});

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`)
});