const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
app.use(express.json());

const url = 'mongodb://db:27017';
const client = new MongoClient(url);

let db;

// conectar a MongoDB
async function conectar() {
  await client.connect();
  db = client.db('reservasDB');
  console.log('Conectado a MongoDB');
}

conectar();

// obtener reservas
app.get('/reservas', async (req, res) => {
  const reservas = await db.collection('reservas').find().toArray();
  res.json(reservas);
});

// crear reserva
app.post('/reservas', async (req, res) => {
  const { nombre, fecha } = req.body;

  await db.collection('reservas').insertOne({ nombre, fecha });

  res.json({ mensaje: 'Reserva guardada' });
});

app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});