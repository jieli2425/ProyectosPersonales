import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ClienteMenu() {
  const [productos, setProductos] = useState([]);
  const [pedido, setPedido] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/productos')
      .then(res => setProductos(res.data))
      .catch(console.error);
  }, []);

  const agregarProducto = (producto) => {
    setPedido(prev => [...prev, { producto: producto._id, nombre: producto.nombre, cantidad: 1 }]);
  };

  const enviarPedido = () => {
    axios.post('http://localhost:5000/api/pedidos', {
      mesa: 1,
      productos: pedido
    }).then(() => {
      alert('Pedido enviado');
      setPedido([]);
    }).catch(() => alert('Error enviando pedido'));
  };

  return (
    <div className="container">
      <h2>Menú</h2>
      <div className="row">
        {productos.map(p => (
          <div key={p._id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5>{p.nombre}</h5>
                <p>{p.precio} €</p>
                <button className="btn btn-primary" onClick={() => agregarProducto(p)}>Agregar</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {pedido.length > 0 && (
        <>
          <h3>Pedido actual</h3>
          <ul className="list-group mb-3">
            {pedido.map((item, i) => (
              <li key={i} className="list-group-item">{item.nombre} x {item.cantidad}</li>
            ))}
          </ul>
          <button className="btn btn-success" onClick={enviarPedido}>Enviar Pedido</button>
        </>
      )}
    </div>
  );
}