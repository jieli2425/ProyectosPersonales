import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminPanel() {
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProductos = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/productos');
      setProductos(res.data);
    } catch (err) {
      setError('Error cargando productos');
    }
  };

  const fetchPedidos = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/pedidos');
      setPedidos(res.data);
    } catch (err) {
      setError('Error cargando pedidos');
    }
  };

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      await Promise.all([fetchProductos(), fetchPedidos()]);
      setLoading(false);
    };
    fetchAll();
  }, []);

  const cambiarEstadoPedido = async (pedidoId, nuevoEstado) => {
    try {
      await axios.patch(`http://localhost:5000/api/pedidos/${pedidoId}`, { estado: nuevoEstado });
      setPedidos(pedidos.map(p => p._id === pedidoId ? {...p, estado: nuevoEstado} : p));
    } catch {
      alert('Error actualizando estado del pedido');
    }
  };

  if (loading) return <div className="container"><h3>Cargando datos...</h3></div>;

  return (
    <div className="container">
      <h2 className="mb-4">Panel de Administración</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <h4>Productos</h4>
      <table className="table table-striped mb-5">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio (€)</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(producto => (
            <tr key={producto._id}>
              <td>{producto.nombre}</td>
              <td>{producto.categoria}</td>
              <td>{producto.precio.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4>Pedidos</h4>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Mesa</th>
            <th>Productos</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map(pedido => (
            <tr key={pedido._id}>
              <td>{pedido.mesa}</td>
              <td>
                <ul>
                  {pedido.productos.map(prod => (
                    <li key={prod.productoId}>{prod.nombre} x {prod.cantidad}</li>
                  ))}
                </ul>
              </td>
              <td>{pedido.estado}</td>
              <td>
                <select
                  className="form-select"
                  value={pedido.estado}
                  onChange={(e) => cambiarEstadoPedido(pedido._id, e.target.value)}
                >
                  <option value="pendiente">Pendiente</option>
                  <option value="en preparación">En preparación</option>
                  <option value="listo">Listo</option>
                  <option value="entregado">Entregado</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}