CREATE DATABASE IF NOT EXISTS Paises_7A
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE Paises_7A;

CREATE TABLE IF NOT EXISTS paises (
  pais_id INT NOT NULL AUTO_INCREMENT,
  pais_descripcion VARCHAR(255) NOT NULL,
  PRIMARY KEY (pais_id)
);

-- Datos de ejemplo opcionales:
-- INSERT INTO paises (pais_descripcion) VALUES ('Argentina'), ('Chile'), ('Uruguay');
