-- Tabla de Candidatos
CREATE TABLE candidates (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    gender ENUM('M', 'F', 'O') NOT NULL,
    salary DECIMAL(10, 2) NOT NULL,
    expected_salary DECIMAL(10, 2),
    position VARCHAR(100),
    experience INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO candidates (name, email, gender, salary, expected_salary, position, experience) VALUES
('Juan Perez', 'juan.perez@example.com', 'M', 50000, 60000, 'Developer', 3),
('Maria Gomez', 'maria.gomez@example.com', 'F', 55000, 65000, 'Tester', 4),
('Pedro Ramirez', 'pedro.ramirez@example.com', 'M', 52000, 70000, 'Analyst', 2),
('Sofia Lopez', 'sofia.lopez@example.com', 'F', 58000, 62000, 'Designer', 5),
('Carlos Martinez', 'carlos.martinez@example.com', 'M', 53000, 68000, 'Project Manager', 6);

-- Tabla de Usuarios
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL, -- Asegúrate de que esta longitud sea suficiente para el hash.
    enabled BOOLEAN NOT NULL
);

-- Tabla de Roles
CREATE TABLE roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

-- Tabla de Relación Usuarios y Roles (Muchos a Muchos)
CREATE TABLE user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);

-- Inserción de Roles
INSERT INTO roles (name) VALUES ('USER'), ('ADMIN');

-- Crear un usuario de prueba con rol ADMIN
INSERT INTO users (username, password, enabled) 
VALUES ('admin', '$2a$10$iNMPtcS4CEb55qLmoCOsxOqftfe8c..Gkv4kQyZFIaYnYJWzBsl1m', true);

INSERT INTO users (username, password, enabled) 
VALUES ('user', '$2a$10$HriYAxoik37kTEezeIU73e8f8z..0CRovFgT2RcAupO2SLaiCDrWu', true);

-- Asignación de Rol ADMIN al Usuario
INSERT INTO user_roles (user_id, role_id) VALUES (1, 2); -- Asignar ADMIN al usuario 'admin'
INSERT INTO user_roles (user_id, role_id) VALUES (2, 1); -- Asignar USER al usuario 'user'
