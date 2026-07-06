const mongoose = require('mongoose');

const ProductoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio']
  },
  descripcion: {
    type: String,
    required: [true, 'La descripción es obligatoria']
  },
  precio: {
    type: Number,  // OBLIGATORIAMENTE Number, nada de String
    required: [true, 'El precio es obligatorio'],
    min: [1, 'El precio debe ser mayor a 0']
  },
  imagen: {
    type: String,
    required: [true, 'La imagen es obligatoria']
  }
});

module.exports = mongoose.model('Producto', ProductoSchema);