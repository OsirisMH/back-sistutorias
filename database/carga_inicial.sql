-- Secciones del sistema
INSERT INTO "ModuloSistema" (nombre, ruta, "usuarioRegistroID") VALUES ('Dashboard', '', 1);
INSERT INTO "ModuloSistema" (nombre, ruta, "usuarioRegistroID") VALUES ('Catálogos', '', 1);

-- Trigger para actualizar los permisos del administrador
CREATE OR REPLACE FUNCTION fn_actualizar_permisos_admin()
  RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO "PermisoModulo" ("perfilID", "moduloSistemaID", "usuarioRegistroID")
    VALUES (1, NEW.id, 1);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tr_actualizar_permisos_admin
AFTER INSERT ON "ModuloSistema"
FOR EACH ROW
EXECUTE FUNCTION fn_actualizar_permisos_admin();

-- Módulos del sistema
INSERT INTO "ModuloSistema" (nombre, ruta, "moduloPadreID", "usuarioRegistroID") VALUES ('Asesores', '', 2, 1);