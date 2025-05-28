import React from 'react';

export default function Navbar({ user, setUser }) {
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div className="container">
        <a className="navbar-brand" href="/">BarApp</a>
        <div>
          {user ? (
            <>
              <span className="navbar-text me-3">Hola, {user.email}</span>
              <button className="btn btn-outline-light btn-sm" onClick={logout}>Cerrar sesión</button>
            </>
          ) : (
            <>
              <a className="btn btn-outline-light btn-sm me-2" href="#/login">Login</a>
              <a className="btn btn-outline-light btn-sm" href="#/register">Registro</a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}