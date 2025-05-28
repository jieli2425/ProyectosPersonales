import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/navbar';
import Login from './components/login';
import Register from './components/registro';
import ClienteMenu from './components/clienteMenu';
import TrabajadorPedidos from './components/trabajadorPedidos';
import AdminPanel from './components/admin';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setUser({ email: 'usuario@demo.com', role: 'cliente' });
    }
  }, []);

  if (!user) {
    return (
      <Router>
        <Navbar user={null} setUser={setUser} />
        <Routes>
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        {user.role === 'admin' && (
          <Route path="/" element={<AdminPanel />} />
        )}
        {user.role === 'cliente' && (
          <Route path="/" element={<ClienteMenu />} />
        )}
        {user.role === 'trabajador' && (
          <Route path="/" element={<TrabajadorPedidos />} />
        )}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}