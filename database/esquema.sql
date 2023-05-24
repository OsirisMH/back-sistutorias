CREATE TABLE "Perfil" (
	id serial PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  descripcion VARCHAR(255) DEFAULT NULL,
  estatus BOOLEAN NOT NULL DEFAULT TRUE,
  activo BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO "Perfil" (nombre) VALUES ('Administrador');
INSERT INTO "Perfil" (nombre) VALUES ('Asesor');

CREATE TABLE "Usuario" (
  id serial NOT NULL PRIMARY KEY,
  username varchar(50) NOT NULL,
  password varchar(100) NOT NULL,
  "perfilID" INT NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
	estatus BOOLEAN NOT NULL DEFAULT TRUE,
  FOREIGN KEY ("perfilID") REFERENCES "Perfil" (id)
);

INSERT INTO "Usuario" (username, password, "perfilID") VALUES ('admin', '123', 1);

ALTER TABLE "Usuario" ADD COLUMN "usuarioRegistroID" INT NOT NULL DEFAULT 1 REFERENCES "Usuario" (id);
ALTER TABLE "Usuario" ADD COLUMN "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW();
ALTER TABLE "Usuario" ADD COLUMN "usuarioModificacionID" INT REFERENCES "Usuario" (id);
ALTER TABLE "Usuario" ADD COLUMN "fechaModificacion" TIMESTAMP;

ALTER TABLE "Perfil" ADD COLUMN "usuarioRegistroID" INT NOT NULL DEFAULT 1 REFERENCES "Usuario" (id);
ALTER TABLE "Perfil" ADD COLUMN "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW();
ALTER TABLE "Perfil" ADD COLUMN "usuarioModificacionID" INT REFERENCES "Usuario" (id);
ALTER TABLE "Perfil" ADD COLUMN "fechaModificacion" TIMESTAMP;

CREATE TABLE "ModuloSistema" (
  id serial PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  ruta VARCHAR(255) NOT NULL,
  icono VARCHAR(50) DEFAULT NULL,
  "moduloPadreID" INT DEFAULT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
	estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "PermisoModulo" (
  "perfilID" INT NOT NULL,
  "moduloSistemaID" INT NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
	estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  PRIMARY KEY ("perfilID", "moduloSistemaID"),
  FOREIGN KEY ("perfilID") REFERENCES "Perfil" (id),
  FOREIGN KEY ("moduloSistemaID") REFERENCES "ModuloSistema" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "Carrera" (
  id serial NOT NULL PRIMARY KEY,
  nombre TEXT NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
	estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

INSERT INTO "Carrera" (nombre, "usuarioRegistroID") VALUES ('Licenciatura en Informática', 1);
INSERT INTO "Carrera" (nombre, "usuarioRegistroID") VALUES ('Licenciatura en Ingeniería en Telecomunicaciones, Sistemas y Electrónica', 1);
INSERT INTO "Carrera" (nombre, "usuarioRegistroID") VALUES ('Licenciatura en Informática (Virtual)', 1);

CREATE TABLE "Alumno" (
  id serial NOT NULL PRIMARY KEY,
  "carreraID" int NOT NULL,
  numeroCuenta varchar(10) NOT NULL,
  nombre varchar(50) NOT NULL,
  generacion varchar(10) NOT NULL,
  telefono varchar(10) NOT NULL,
  correo varchar(100) NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
	estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("carreraID") REFERENCES "Carrera" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "DetalleAlumno" (
  id serial NOT NULL PRIMARY KEY,
  "alumnoID" int NOT NULL,
  becado BOOLEAN NOT NULL DEFAULT FALSE,
  "casaDeEstudiante" BOOLEAN NOT NULL DEFAULT FALSE,
  trabaja BOOLEAN NOT NULL DEFAULT FALSE,
  "padreDeFamilia" BOOLEAN NOT NULL DEFAULT FALSE,
  foraneo BOOLEAN NOT NULL DEFAULT FALSE,
  "condicionEspecial" VARCHAR(100),
  deportista BOOLEAN NOT NULL DEFAULT FALSE,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("alumnoID") REFERENCES "Alumno" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "Maestro" (
  id serial NOT NULL PRIMARY KEY,
  nombre varchar(50) NOT NULL,
  correo varchar(100) NOT NULL,
  telefono varchar(10),
  activo BOOLEAN NOT NULL DEFAULT TRUE,
	estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "Grupo" (
  id serial NOT NULL PRIMARY KEY,
  grupo int NOT NULL,
  grado int NOT NULL,
  "carreraID" int NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
	estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("carreraID") REFERENCES "Carrera" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "Materia" (
  id serial NOT NULL PRIMARY KEY,
  nombre varchar(50) NOT NULL,
  "carreraID" int NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
	estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("carreraID") REFERENCES "Carrera" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "Calificacion" (
  id bigserial NOT NULL PRIMARY KEY,
  valor decimal(5,2) NOT NULL,
  "alumnoID" int NOT NULL,
  "materiaID" int NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
	estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("alumnoID") REFERENCES "Alumno" (id),
  FOREIGN KEY ("materiaID") REFERENCES "Materia" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "AsesorAlumno" (
  id serial NOT NULL PRIMARY KEY,
  "alumnoID" int NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("alumnoID") REFERENCES "Alumno" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "AsesorMaestro" (
  id serial NOT NULL PRIMARY KEY,
  "maestroID" int NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("maestroID") REFERENCES "Alumno" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "Tutor" (
  id serial NOT NULL PRIMARY KEY,
  "maestroID" int NOT NULL,
  "grupoID" int NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("maestroID") REFERENCES "Maestro" (id),
  FOREIGN KEY ("grupoID") REFERENCES "Grupo" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "MateriaAsesoradaAlumno" (
  id bigserial NOT NULL PRIMARY KEY,
  "alumnoAsesorID" int NOT NULL,
  "materiaID" int NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("alumnoAsesorID") REFERENCES "AsesorAlumno" (id),
  FOREIGN KEY ("materiaID") REFERENCES "Materia" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

CREATE TABLE "MateriaAsesoradaMaestro" (
  id bigserial NOT NULL PRIMARY KEY,
  "maestroAsesorID" int NOT NULL,
  "materiaID" int NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  estatus BOOLEAN NOT NULL DEFAULT TRUE,
  "usuarioRegistroID" INT NOT NULL,
  "fechaRegistro" TIMESTAMP NOT NULL DEFAULT NOW(),
  "usuarioModificacionID" INT,
  "fechaModificacion" TIMESTAMP,
  FOREIGN KEY ("maestroAsesorID") REFERENCES "AsesorMaestro" (id),
  FOREIGN KEY ("materiaID") REFERENCES "Materia" (id),
  FOREIGN KEY ("usuarioRegistroID") REFERENCES "Usuario" (id),
  FOREIGN KEY ("usuarioModificacionID") REFERENCES "Usuario" (id)
);

ALTER TABLE "Usuario" ADD COLUMN "alumnoAsesorID" INT DEFAULT NULL REFERENCES "Alumno" (id);
ALTER TABLE "Usuario" ADD COLUMN "maestroAsesorID" INT DEFAULT NULL REFERENCES "Maestro" (id);
