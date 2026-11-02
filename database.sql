-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Versión del servidor:         8.4.3 - MySQL Community Server - GPL
-- SO del servidor:              Win64
-- HeidiSQL Versión:             12.8.0.6908
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Volcando estructura de base de datos para hardwarelab_db
CREATE DATABASE IF NOT EXISTS `hardwarelab_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `hardwarelab_db`;

-- Volcando estructura para tabla hardwarelab_db.equipos
CREATE TABLE IF NOT EXISTS `equipos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cliente` varchar(100) NOT NULL,
  `dispositivo` varchar(100) NOT NULL,
  `problema` text NOT NULL,
  `estado` enum('Pendiente','En Diagnostico','Reparado','Entregado') DEFAULT 'Pendiente',
  `fecha_ingreso` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Volcando datos para la tabla hardwarelab_db.equipos: ~5 rows (aproximadamente)
INSERT INTO `equipos` (`id`, `cliente`, `dispositivo`, `problema`, `estado`, `fecha_ingreso`) VALUES
	(1, 'Juan Pérez', 'Laptop HP Pavilion', 'No enciende la pantalla', 'Pendiente', '2026-11-02 03:00:21'),
	(2, 'Maria Lopez', 'PC Escritorio Ryzen 5', 'Mantenimiento preventivo y cambio de pasta termica', 'En Diagnostico', '2026-11-02 03:00:21'),
	(3, 'Juan Pérez', 'Laptop HP Pavilion', 'No enciende la pantalla', 'Pendiente', '2026-11-02 03:00:31'),
	(4, 'Maria Lopez', 'PC Escritorio Ryzen 5', 'Mantenimiento preventivo y cambio de pasta termica', 'En Diagnostico', '2026-11-02 03:00:31'),
	(5, 'Carlos Ruiz', 'Impresora Epson L3110', 'Atasco de papel constante', 'Pendiente', '2026-11-02 03:31:49');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
