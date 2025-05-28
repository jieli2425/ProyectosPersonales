const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
  mesa: { type: String, required: true },
  productos: [
    {
      productoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Producto' },
      nombre: String,
      cantidad: Number,
    },
  ],
  estado: { type: String, default: 'pendiente' },
  creadoEn: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Pedido', pedidoSchema);