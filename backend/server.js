// Importamos las herramientas
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Creamos la aplicación
const app = express();

// Middlewares (permiten leer datos y conectar con el frontend)
app.use(cors());
app.use(express.json()); // Para entender datos en formato JSON

// Conectamos a la base de datos MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Conectado a MongoDB exitosamente'))
  .catch((error) => console.log('❌ Error de conexión:', error));

// Usamos las rutas que creamos
app.use('/api/productos', require('./routes/productos'));
app.use('/api/clientes', require('./routes/clientes'));

// Iniciamos el servidor
const PUERTO = process.env.PORT || 5000;
app.listen(PUERTO, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PUERTO}`);
});