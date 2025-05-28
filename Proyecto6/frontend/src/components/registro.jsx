import React, { useState } from 'react';
import axios from 'axios';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('cliente');
  const [message, setMessage] = useState(null);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', { email, password, role });
      setMessage('Usuario creado correctamente');
    } catch {
      setMessage('Error al registrar');
    }
  };

  return (
    <div className="container col-md-4">
      <h2>Registro</h2>
      <form onSubmit={handleRegister}>
        <input
          className="form-control mb-2"
          type="email" placeholder="Email"
          value={email} onChange={e => setEmail(e.target.value)} required
        />
        <input
          className="form-control mb-2"
          type="password" placeholder="Contraseña"
          value={password} onChange={e => setPassword(e.target.value)} required
        />
        <select className="form-select mb-2" value={role} onChange={e => setRole(e.target.value)}>
          <option value="cliente">Cliente</option>
          <option value="trabajador">Trabajador</option>
        </select>
        {message && <div className="alert alert-info">{message}</div>}
        <button className="btn btn-success w-100" type="submit">Registrar</button>
      </form>
    </div>
  );
}