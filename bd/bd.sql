CREATE DATABASE actividad_bd;
use actividad_bd;

DROP TABLE IF EXISTS actividades;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    contraseña VARCHAR(255) NOT NULL,
    rol VARCHAR(50) NOT NULL
);

CREATE TABLE actividades (
    id_actividad INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descripcion TEXT,
    fecha DATE,
    hora TIME,
    id_usuario INT,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

DELIMITER $$

-- Listar
CREATE PROCEDURE sp_listar_usuarios()
BEGIN
    SELECT * FROM usuarios;
END $$

-- Obtener por ID
CREATE PROCEDURE sp_obtener_usuarioxid(IN p_id INT)
BEGIN
    SELECT * FROM usuarios WHERE id_usuario = p_id;
END $$

-- Crear
CREATE PROCEDURE sp_crear_usuario(
    IN p_nombre VARCHAR(100),
    IN p_email VARCHAR(100),
    IN p_contraseña VARCHAR(255),
    IN p_rol VARCHAR(50)
)
BEGIN
    INSERT INTO usuarios (nombre, email, contraseña, rol)
    VALUES (p_nombre, p_email, p_contraseña, p_rol);
END $$

-- Actualizar
CREATE PROCEDURE sp_actualizar_usuario(
    IN p_id INT,
    IN p_nombre VARCHAR(100),
    IN p_email VARCHAR(100),
    IN p_contraseña VARCHAR(255),
    IN p_rol VARCHAR(50)
)
BEGIN
    UPDATE usuarios
    SET nombre = p_nombre,
        email = p_email,
        contraseña = p_contraseña,
        rol = p_rol
    WHERE id_usuario = p_id;
END $$

-- Eliminar
CREATE PROCEDURE sp_eliminar_usuario(IN p_id INT)
BEGIN
    DELETE FROM usuarios WHERE id_usuario = p_id;
END $$

DELIMITER ;

DELIMITER $$

CREATE PROCEDURE sp_login(IN p_nombre VARCHAR(100), IN p_contraseña VARCHAR(255))
BEGIN
    SELECT * FROM usuarios 
    WHERE nombre = p_nombre AND contraseña = p_contraseña
    LIMIT 1;
END $$

INSERT INTO usuarios (nombre, email, contraseña, rol) 
VALUES ('admin', 'admin@gmail.com', '123456', 'admin');

INSERT INTO actividades (titulo, descripcion, fecha, hora, id_usuario) VALUES
('Reunión de equipo',     'Revisión semanal del proyecto',         '2026-05-15', '09:00:00', 1),
('Entrega de informe',    'Entregar informe mensual al supervisor', '2026-05-16', '10:30:00', 1),
('Capacitación',          'Taller de nuevas herramientas',         '2026-05-17', '14:00:00', 1),
('Revisión de código',    'Code review con el equipo',             '2026-05-18', '11:00:00', 1),
('Presentación cliente',  'Demo del avance del proyecto',          '2026-05-19', '16:00:00', 1);