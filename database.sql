
CREATE DATABASE IF NOT EXISTS master_rsi CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE master_rsi;

-- Table etudiants
CREATE TABLE IF NOT EXISTS etudiants (
  id INT(4) NOT NULL AUTO_INCREMENT,
  login VARCHAR(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  pass VARCHAR(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  nom VARCHAR(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  note1 INT(4) DEFAULT 0,
  note2 INT(4) DEFAULT 0,
  moyenne FLOAT DEFAULT 0,
  longitude FLOAT DEFAULT 0,
  latitude FLOAT DEFAULT 0,
  PRIMARY KEY (id),
  UNIQUE KEY login (login)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table images
CREATE TABLE IF NOT EXISTS images (
  id INT(11) NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  type VARCHAR(6) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  size INT(4) NOT NULL,
  bin_img LONGBLOB NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Données de test (mot de passe: "password123")
-- Remplacez le hash si nécessaire
INSERT INTO etudiants (login, pass, nom, note1, note2, moyenne, longitude, latitude) VALUES
('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 15, 18, 16.5, -7.5893, 33.5731),
('ahmed', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Ahmed', 10, 12, 11, -7.6114, 33.5950),
('sara', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Sara', 12, 14, 13, -7.5900, 33.5700);

-- Note: le mot de passe pour tous ces comptes de test est "password"
