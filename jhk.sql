CREATE DATABASE IF NOT EXISTS hardwarelab_db;
USE hardwarelab_db;

CREATE TABLE IF NOT EXISTS equipos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente VARCHAR(100) NOT NULL,
    dispositivo VARCHAR(100) NOT NULL,
    problema TEXT NOT NULL,
    estado ENUM('Pendiente', 'En Diagnostico', 'Reparado', 'Entregado') DEFAULT 'Pendiente',
    fecha_ingreso TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO equipos (cliente, dispositivo, problema, estado) VALUES
('Juan Pérez', 'Laptop HP Pavilion', 'No enciende la pantalla', 'Pendiente'),
('Maria Lopez', 'PC Escritorio Ryzen 5', 'Mantenimiento preventivo y cambio de pasta termica', 'En Diagnostico');