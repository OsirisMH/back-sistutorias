-- Secciones del sistema
INSERT INTO modulo_sistema (nombre, ruta, usuario_registro_id) VALUES ('Dashboard', NULL, 1);
INSERT INTO modulo_sistema (nombre, ruta, usuario_registro_id) VALUES ('Catálogos', NULL, 1);

-- Trigger para actualizar los permisos del administrador
CREATE OR REPLACE FUNCTION fn_actualizar_permisos_admin()
  RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO permiso_modulo (perfil_id, modulo_sistema_id, usuario_registro_id)
    VALUES (1, NEW.id, 1);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tr_actualizar_permisos_admin
AFTER INSERT ON modulo_sistema
FOR EACH ROW
EXECUTE FUNCTION fn_actualizar_permisos_admin();

-- Trigger para verificar que el correo sea único
CREATE OR REPLACE FUNCTION fn_before_update_email_on_alumno()
RETURNS TRIGGER AS $$
BEGIN
    -- Verificar si el correo existe en la tabla maestro
    IF EXISTS (SELECT 1 FROM maestro WHERE correo = NEW.correo) THEN
        RAISE EXCEPTION 'El correo no se encuentra disponible';
    END IF;

    -- Verificar si el correo existe en otros registros de la tabla alumno (excluyendo el registro actual)
    IF EXISTS (SELECT 1 FROM alumno WHERE correo = NEW.correo AND id != NEW.id) THEN
        RAISE EXCEPTION 'El correo no se encuentra disponible';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_before_update_email_on_maestro()
RETURNS TRIGGER AS $$
BEGIN
    -- Verificar si el correo existe en la tabla alumno
    IF EXISTS (SELECT 1 FROM alumno WHERE correo = NEW.correo) THEN
        RAISE EXCEPTION 'El correo no se encuentra disponible';
    END IF;

    -- Verificar si el correo existe en otros registros de la tabla maestro (excluyendo el registro actual)
    IF EXISTS (SELECT 1 FROM maestro WHERE correo = NEW.correo AND id != NEW.id) THEN
        RAISE EXCEPTION 'El correo no se encuentra disponible';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tr_before_update_email_on_maestro
BEFORE UPDATE ON maestro
FOR EACH ROW
EXECUTE FUNCTION fn_before_update_email_on_maestro();


CREATE TRIGGER tr_before_update_email_on_alumno
BEFORE UPDATE ON alumno
FOR EACH ROW
EXECUTE FUNCTION fn_before_update_email_on_alumno();


-- Módulos del sistema
INSERT INTO modulo_sistema (nombre, ruta, modulo_padre_id, usuario_registro_id) VALUES ('Asesores', NULL, 2, 1);