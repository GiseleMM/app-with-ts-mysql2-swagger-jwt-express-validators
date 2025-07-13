-- Base de datos
CREATE DATABASE IF NOT EXISTS dream_catcher CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dream_catcher;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de sueños
CREATE TABLE IF NOT EXISTS dreams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    dream_type ENUM('Lúcido', 'Pesadilla', 'Abstracto', 'Feliz') NOT NULL,
    danger_level INT NOT NULL CHECK (danger_level BETWEEN 0 AND 100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Índices opcionales
CREATE INDEX idx_user_id ON dreams(user_id);
CREATE INDEX idx_dream_type ON dreams(dream_type);