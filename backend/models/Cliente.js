const mongoose = require('mongoose');

// Estructura sencilla para los clientes
const clienteSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  correo: {
    type: String,
    required: true
  },
  celular: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Cliente', clienteSchema);