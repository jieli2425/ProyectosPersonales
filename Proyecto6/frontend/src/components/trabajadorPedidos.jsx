import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

export default function TrabajadorPedidos() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    socket.on('nuevoPedido', (pedido) => {
      setPedidos(prev => [...prev, pedido]);
    });

    return () => socket.off('nuevoPedido');
  }, []);

  return (
    <div className="container">
      <h2>Pedidos recibidos</h2>
      <ul className="list-group">
        {pedidos.map((p, i) => (
          <li key={i} className="list-group-item">
            <b>Mesa:</b> {p.mesa} - <b>Productos:</b> {p.productos.length}
          </li>
        ))}
      </ul>
    </div>
  );
}