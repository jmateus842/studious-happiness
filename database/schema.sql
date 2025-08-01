-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS suscriptores_db;
USE suscriptores_db;

-- Tabla de suscriptores
CREATE TABLE IF NOT EXISTS suscriptores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de intereses
CREATE TABLE IF NOT EXISTS intereses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    descripcion VARCHAR(100) NOT NULL UNIQUE
);

-- Tabla de relación suscriptor-intereses (muchos a muchos)
CREATE TABLE IF NOT EXISTS suscriptor_intereses (
    suscriptores_id INT NOT NULL,
    intereses_id INT NOT NULL,
    PRIMARY KEY (suscriptores_id, intereses_id),
    FOREIGN KEY (suscriptores_id) REFERENCES suscriptores(id) ON DELETE CASCADE,
    FOREIGN KEY (intereses_id) REFERENCES intereses(id) ON DELETE CASCADE
);

-- Crear índices para optimizar consultas
CREATE INDEX idx_suscriptores_email ON suscriptores(email);
CREATE INDEX idx_suscriptores_fecha ON suscriptores(fecha_registro);
CREATE INDEX idx_intereses_descripcion ON intereses(descripcion);

-- Mostrar las tablas creadas
SHOW TABLES; 