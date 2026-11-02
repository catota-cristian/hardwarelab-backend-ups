const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const session = require('express-session');
require('dotenv').config();

const equiposRoutes = require('./routes/equiposRoutes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: '*' }
});

app.set('socketio', io);

app.use(cors());
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET || 'secret_key',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 3600000 }
}));

// Servir la interfaz visual desde la carpeta public
app.use(express.static('public'));

app.use('/api/equipos', equiposRoutes);

io.on('connection', (socket) => {
    console.log('Cliente conectado vía WebSocket:', socket.id);
    socket.on('disconnect', () => {
        console.log('Cliente desconectado:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Servidor de HardwareLab UPS corriendo en http://localhost:${PORT}`);
});