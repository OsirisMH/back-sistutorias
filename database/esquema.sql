CREATE TABLE perfil (
	id serial PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE,
  descripcion VARCHAR(255),
  habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  borrado_logico TIMESTAMPTZ
);

INSERT INTO perfil (nombre) VALUES ('Administrador');
INSERT INTO perfil (nombre) VALUES ('Asesor');

CREATE TABLE usuario (
  id serial NOT NULL PRIMARY KEY,
  username varchar(50) NOT NULL UNIQUE,
  password varchar(255) NOT NULL,
  perfil_id INT NOT NULL,
  foto_url TEXT,
  habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (perfil_id) REFERENCES perfil (id)
);

INSERT INTO usuario (username, password, perfil_id) VALUES ('admin', '$2a$10$aMEN0TBorLC5AtUwLLkd6uFTetymVgfNYr66xj2HL3oo6cd7u419u', 1);

ALTER TABLE usuario ADD COLUMN usuario_registro_id INT DEFAULT 1 REFERENCES usuario (id);
ALTER TABLE usuario ADD COLUMN usuario_modificacion_id INT REFERENCES usuario (id);
ALTER TABLE usuario ADD COLUMN fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE usuario ADD COLUMN fecha_modificacion TIMESTAMPTZ;

ALTER TABLE perfil ADD COLUMN usuario_registro_id INT DEFAULT 1 REFERENCES usuario (id);
ALTER TABLE perfil ADD COLUMN usuario_modificacion_id INT REFERENCES usuario (id);
ALTER TABLE perfil ADD COLUMN fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE perfil ADD COLUMN fecha_modificacion TIMESTAMPTZ;

CREATE TABLE modulo_sistema (
  id serial PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE,
  ruta TEXT UNIQUE,
  icono VARCHAR(50) DEFAULT NULL,
  modulo_padre_id INT DEFAULT NULL,
	habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (modulo_padre_id) REFERENCES modulo_sistema (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE permiso_modulo (
  perfil_id INT NOT NULL,
  modulo_sistema_id INT NOT NULL,
	habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  PRIMARY KEY (perfil_id, modulo_sistema_id),
  FOREIGN KEY (perfil_id) REFERENCES perfil (id),
  FOREIGN KEY (modulo_sistema_id) REFERENCES modulo_sistema (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE carrera (
  id serial NOT NULL PRIMARY KEY,
  nombre TEXT NOT NULL UNIQUE,
	habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

INSERT INTO carrera (nombre, usuario_registro_id) VALUES ('Licenciatura en Informática', 1);
INSERT INTO carrera (nombre, usuario_registro_id) VALUES ('Licenciatura en Ingeniería en Telecomunicaciones, Sistemas y Electrónica', 1);
INSERT INTO carrera (nombre, usuario_registro_id) VALUES ('Licenciatura en Informática (Virtual)', 1);

CREATE TABLE aula (
  id serial NOT NULL PRIMARY KEY,
  numero_aula int NOT NULL UNIQUE,
  modulo varchar(3) NOT NULL,
  piso smallint NOT NULL,
  capacidad int NOT NULL,
  habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  CONSTRAINT uc_aula_unico UNIQUE (numero_aula, modulo, piso),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE grupo_academico (
  id serial NOT NULL PRIMARY KEY,
  numero_grupo int NOT NULL,
  grado int NOT NULL,
  turno varchar(10) NOT NULL,
  carrera_id int NOT NULL,
  aula_id int NOT NULL,
	habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  CONSTRAINT uc_grupo_unico UNIQUE (numero_grupo, grado, turno, carrera_id),
  FOREIGN KEY (carrera_id) REFERENCES carrera (id),
  FOREIGN KEY (aula_id) REFERENCES aula (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE alumno (
  id serial NOT NULL PRIMARY KEY,
  numeroCuenta varchar(10) NOT NULL UNIQUE,
  nombre varchar(50) NOT NULL,
  apellido varchar(50) NOT NULL,
  grupo_academico_id int NOT NULL,
  carrera_id int NOT NULL,
  anio_ingreso smallint NOT NULL,
  anio_culminacion smallint NOT NULL,
  telefono varchar(15),
  correo varchar(100) UNIQUE,
	habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (grupo_academico_id) REFERENCES grupo_academico (id),
  FOREIGN KEY (carrera_id) REFERENCES carrera (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE detalle_alumno (
  id serial NOT NULL PRIMARY KEY,
  alumno_id int NOT NULL UNIQUE,
  becado BOOLEAN NOT NULL DEFAULT FALSE,
  casa_de_estudiante BOOLEAN NOT NULL DEFAULT FALSE,
  trabaja BOOLEAN NOT NULL DEFAULT FALSE,
  padre_de_familia BOOLEAN NOT NULL DEFAULT FALSE,
  foraneo BOOLEAN NOT NULL DEFAULT FALSE,
  condicion_especial VARCHAR(100),
  deportista BOOLEAN NOT NULL DEFAULT FALSE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (alumno_id) REFERENCES alumno (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE materia (
  id serial NOT NULL PRIMARY KEY,
  nombre varchar(50) NOT NULL,
  carrera_id int NOT NULL,
  grado int NOT NULL,
	habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (carrera_id) REFERENCES carrera (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE maestro (
  id serial NOT NULL PRIMARY KEY,
  nombre varchar(50) NOT NULL,
  apellido varchar(50) NOT NULL,
  correo varchar(100) UNIQUE,
  telefono varchar(10),
	habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE materia_maestro (
  id serial NOT NULL PRIMARY KEY,
  maestro_id int NOT NULL,
  materia_id int NOT NULL,
  grupo_academico_id int NOT NULL,
  habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (maestro_id) REFERENCES maestro (id),
  FOREIGN KEY (materia_id) REFERENCES materia (id),
  FOREIGN KEY (grupo_academico_id) REFERENCES grupo_academico (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE calificacion (
  id bigserial NOT NULL PRIMARY KEY,
  valor decimal(5,2) NOT NULL,
  alumno_id int NOT NULL,
  materia_id int NOT NULL,
  maestro_id int NOT NULL,
  tipo_examen varchar(20) NOT NULL DEFAULT 'ORDINARIO',
	habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (alumno_id) REFERENCES alumno (id),
  FOREIGN KEY (materia_id) REFERENCES materia (id),
  FOREIGN KEY (maestro_id) REFERENCES maestro (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE asesor (
  id INT PRIMARY KEY REFERENCES usuario(id),
  alumno_id int NOT NULL UNIQUE,
  horario_lunes tstzrange,
  horario_martes tstzrange,
  horario_miercoles tstzrange,
  horario_jueves tstzrange,
  horario_viernes tstzrange,
  horario_sabado tstzrange,
  horario_domingo tstzrange,
  habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (alumno_id) REFERENCES alumno (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE materia_asesorada (
  id serial NOT NULL PRIMARY KEY,
  asesor_id int NOT NULL,
  materia_id int NOT NULL,
  habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (asesor_id) REFERENCES asesor (id),
  FOREIGN KEY (materia_id) REFERENCES materia (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE tutor (
  id INT PRIMARY KEY REFERENCES usuario(id),
  maestro_id int NOT NULL UNIQUE,
  habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (maestro_id) REFERENCES maestro (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);

CREATE TABLE tutor_grupo (
  id serial NOT NULL PRIMARY KEY,
  tutor_id int NOT NULL,
  grupo_academico_id int NOT NULL UNIQUE,
  habilitado BOOLEAN NOT NULL DEFAULT TRUE,
  usuario_registro_id INT NOT NULL,
  usuario_modificacion_id INT,
  fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_modificacion TIMESTAMPTZ,
  borrado_logico TIMESTAMPTZ,
  FOREIGN KEY (tutor_id) REFERENCES tutor (id),
  FOREIGN KEY (grupo_academico_id) REFERENCES grupo_academico (id),
  FOREIGN KEY (usuario_registro_id) REFERENCES usuario (id),
  FOREIGN KEY (usuario_modificacion_id) REFERENCES usuario (id)
);
