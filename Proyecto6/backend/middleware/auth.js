const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
  const token = req.header('Authorization')?.split(' ')[1]; // "Bearer TOKEN"

  if (!token) return res.status(401).json({ message: 'Acceso denegado, token no proporcionado' });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch {
    res.status(400).json({ message: 'Token inválido' });
  }
}

function verifyAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Acceso restringido: solo administradores' });
  }
  next();
}

module.exports = { verifyToken, verifyAdmin };