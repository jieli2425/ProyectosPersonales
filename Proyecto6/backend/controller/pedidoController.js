const Pedido = require('../models/pedido');

exports.crearPedido = async (req, res, io) => {
  const { mesa, productos } = req.body;
  const nuevoPedido = new Pedido({ mesa, productos });

  try {
    const pedidoGuardado = await nuevoPedido.save();
    io.emit('nuevoPedido', pedidoGuardado);
    res.status(201).json(pedidoGuardado);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};