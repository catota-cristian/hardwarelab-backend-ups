const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const session = require('express-session');
const compression = require('compression');
require('dotenv').config();

const db = require('./config/db');
const equiposRoutes = require('./routes/equiposRoutes');

const app = express();

// Permitir orígenes configurados por entorno (Netlify en producción o localhost en desarrollo)
const allowedOrigins = process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(',').map(url => url.trim())
    : ['http://localhost:5173', 'http://localhost:3000'];

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        credentials: true
    }
});

app.set('socketio', io);

// Optimización de rendimiento: compresión Gzip/Brotli de respuestas HTTP
app.use(compression());

// Configuración CORS segura
app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());

// Logs estructurados de peticiones HTTP para observabilidad en producción
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
    });
    next();
});

app.use(session({
    secret: process.env.SESSION_SECRET || 'secret_key_ups_2026',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        maxAge: 3600000
    }
}));

// Servir la interfaz visual estática de respaldo si se accede directo al backend
app.use(express.static('public'));

// Endpoint de Health Check (verifica estado de la API y conexión real a MySQL)
app.get('/api/health', async (req, res) => {
    try {
        await db.query('SELECT 1');
        res.status(200).json({
            status: 'OK',
            service: 'HardwareLab UPS API',
            database: 'Connected',
            uptime_seconds: Math.floor(process.uptime()),
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('[HEALTH CHECK ERROR]', error.message);
        res.status(503).json({
            status: 'ERROR',
            service: 'HardwareLab UPS API',
            database: 'Disconnected',
            error: error.message
        });
    }
});

// Rutas principales de la API
app.use('/api/equipos', equiposRoutes);

io.on('connection', (socket) => {
    console.log('Cliente conectado vía WebSocket:', socket.id);
    socket.on('disconnect', () => {
        console.log('Cliente desconectado:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor de HardwareLab UPS corriendo en puerto ${PORT}`);
});