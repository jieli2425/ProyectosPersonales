const express = require('express');
const router = express.Router();
const { verifyToken, verifyAdmin } = require('../middleware/auth');
const Producto = require('../models/productos');
const Pedido = require('../models/pedido');

router.use(verifyToken, verifyAdmin);

router.get('/productos', async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/pedidos', async (req, res) => {
  try {
    const pedidos = await Pedido.find();
    res.json(pedidos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/pedidos/:id', async (req, res) => {
  try {
    const pedido = await Pedido.findById(req.params.id);
    if (!pedido) return res.status(404).json({ message: 'Pedido no encontrado' });

    pedido.estado = req.body.estado || pedido.estado;
    const actualizado = await pedido.save();
    res.json(actualizado);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;