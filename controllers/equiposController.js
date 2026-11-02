const db = require('../config/db');

// GET: Obtener todos los equipos
exports.obtenerEquipos = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM equipos ORDER BY fecha_ingreso DESC');
        res.json({ status: 'success', data: rows });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// POST: Registrar un nuevo equipo
exports.crearEquipo = async (req, res) => {
    const { cliente, dispositivo, problema, estado } = req.body;
    
    if (!cliente || !dispositivo || !problema) {
        return res.status(400).json({ status: 'error', message: 'Cliente, dispositivo y problema son requeridos' });
    }

    try {
        const [result] = await db.query(
            'INSERT INTO equipos (cliente, dispositivo, problema, estado) VALUES (?, ?, ?, ?)',
            [cliente, dispositivo, problema, estado || 'Pendiente']
        );
        
        const nuevoEquipo = { id: result.insertId, cliente, dispositivo, problema, estado: estado || 'Pendiente' };

        // Notificación en tiempo real (WebSockets)
        const io = req.app.get('socketio');
        if (io) io.emit('nuevo_equipo', nuevoEquipo);

        res.status(201).json({ status: 'success', message: 'Equipo registrado con éxito', data: nuevoEquipo });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// PUT: Actualizar estado de un equipo
exports.actualizarEquipo = async (req, res) => {
    const { id } = req.params;
    const { estado } = req.body;

    try {
        const [result] = await db.query('UPDATE equipos SET estado = ? WHERE id = ?', [estado, id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ status: 'error', message: 'Equipo no encontrado' });
        }

        const io = req.app.get('socketio');
        if (io) io.emit('actualizacion_equipo', { id, estado });

        res.json({ status: 'success', message: 'Estado del equipo actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// DELETE: Eliminar un equipo
exports.eliminarEquipo = async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await db.query('DELETE FROM equipos WHERE id = ?', [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ status: 'error', message: 'Equipo no encontrado' });
        }

        res.json({ status: 'success', message: 'Equipo eliminado con éxito' });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};