CREATE DATABASE IF NOT EXISTS api_usuarios
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE api_usuarios;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  idade INT NULL,
  PRIMARY KEY (id)
);

INSERT INTO usuarios (nome, email, idade) VALUES
('Ana Souza', 'ana@example.com', 22),
('Bruno Lima', 'bruno@example.com', 25)
ON DUPLICATE KEY UPDATE nome = VALUES(nome);