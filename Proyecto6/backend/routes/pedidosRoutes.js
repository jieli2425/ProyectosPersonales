const express = require('express');
const Pedido = require('../models/pedido');
const auth = require('../middleware/auth');

module.exports = (io) => {
  const router = express.Router();

  router.post('/', async (req, res) => {
    const pedido = await Pedido.create(req.body);
    io.emit('nuevoPedido', pedido);
    res.status(201).json(pedido);
  });

  router.get('/', auth, async (req, res) => {
    const pedidos = await Pedido.find().populate('productos.producto');
    res.json(pedidos);
  });

  router.patch('/:id', async (req, res) => {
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
  return router;
};