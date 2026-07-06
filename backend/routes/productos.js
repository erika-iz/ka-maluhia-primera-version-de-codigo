const express = require('express');
const router = express.Router();
const Producto = require('../models/Producto');

// 📥 OBTENER TODOS
router.get('/', async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al cargar productos', error: error.message });
  }
});

// ➕ AGREGAR NUEVO
router.post('/', async (req, res) => {
  try {
    // 🛠️ AQUÍ ESTABA EL ERROR: aseguramos que precio sea número
    const nuevoProducto = new Producto({
      nombre: req.body.nombre,
      descripcion: req.body.descripcion,
      precio: Number(req.body.precio), // <-- CONVERTIMOS A NÚMERO AQUÍ
      imagen: req.body.imagen
    });

    const productoGuardado = await nuevoProducto.save();
    res.status(201).json(productoGuardado);
  } catch (error) {
    // 🔴 Si hay error, lo mostramos claro en consola
    console.error("❌ ERROR AL GUARDAR:", error);
    res.status(400).json({ mensaje: 'Error al procesar', error: error.message });
  }
});

// ✏️ ACTUALIZAR
router.put('/:id', async (req, res) => {
  try {
    const productoActualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        precio: Number(req.body.precio),
        imagen: req.body.imagen
      },
      { new: true, runValidators: true }
    );
    res.json(productoActualizado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar', error: error.message });
  }
});

// 🗑️ ELIMINAR
router.delete('/:id', async (req, res) => {
  try {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar', error: error.message });
  }
});

module.exports = router;