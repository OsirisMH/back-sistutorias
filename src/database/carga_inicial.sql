-- Secciones del sistema
INSERT INTO modulo_sistema (nombre, ruta, usuario_registro_id) VALUES ('DASHBOARD', NULL, 1);
INSERT INTO modulo_sistema (nombre, ruta, usuario_registro_id) VALUES ('ACTIVIDADES', NULL, 1);
INSERT INTO modulo_sistema (nombre, ruta, usuario_registro_id) VALUES ('CATÁLOGOS', NULL, 1);

-- Aulas
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (1, 1, 2, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (2, 1, 2, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (3, 1, 2, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (4, 1, 2, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (5, 1, 2, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (6, 1, 3, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (7, 1, 3, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (8, 1, 3, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (9, 1, 3, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (10, 2, 2, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (11, 2, 2, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (12, 2, 2, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (13, 1, 1, 30, 1);
INSERT INTO aula (numero_aula, modulo, piso, capacidad, usuario_registro_id) VALUES (14, 1, 1, 30, 1);

-- Grupos
INSERT INTO grupo_academico (numero_grupo, grado, turno, carrera_id, aula_id, usuario_registro_id) VALUES (1, 1, 'M', 1, 10, 1);
INSERT INTO grupo_academico (numero_grupo, grado, turno, carrera_id, aula_id, usuario_registro_id) VALUES (1, 2, 'V', 1, 10, 1);
INSERT INTO grupo_academico (numero_grupo, grado, turno, carrera_id, aula_id, usuario_registro_id) VALUES (1, 3, 'M', 1, 11, 1);
INSERT INTO grupo_academico (numero_grupo, grado, turno, carrera_id, aula_id, usuario_registro_id) VALUES (1, 4, 'V', 1, 11, 1);
INSERT INTO grupo_academico (numero_grupo, grado, turno, carrera_id, aula_id, usuario_registro_id) VALUES (1, 5, 'V', 1, 12, 1);

-- Función para actualizar los permisos del administrador
CREATE OR REPLACE FUNCTION fn_actualizar_permisos_admin()
  RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO permiso_modulo (rol_id, modulo_sistema_id, usuario_registro_id)
    VALUES (1, NEW.id, 1);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para actualizar los permisos del administrador
CREATE TRIGGER tr_actualizar_permisos_admin
AFTER INSERT ON modulo_sistema
FOR EACH ROW
EXECUTE FUNCTION fn_actualizar_permisos_admin();

-- Módulos del sistema
INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Inicio',  NULL, 1, 1);
INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Mapa', NULL, 1, 1);

INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Asesorías',  NULL, 2, 1);
INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Pendientes', NULL, 2, 1);

INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Usuarios', NULL, 3, 1);
INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Asesores', NULL, 3, 1);
INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Tutores',  NULL, 3, 1);
INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Alumnos',  NULL, 3, 1);
INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Maestros', NULL, 3, 1);
INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Materias', NULL, 3, 1);