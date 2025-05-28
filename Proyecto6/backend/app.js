const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');
const pedidoRoutes = require('./routes/pedidosRoutes');
const authRoutes = require('./routes/authRoutes');
const productoRoutes = require('./routes/productosRoutes');
const adminRoutes = require('./routes/adminRoutes');

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.error(err));

app.use('/api/pedidos', pedidoRoutes(io));
app.use('/api/auth', authRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/productos', require('./routes/productos'));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));