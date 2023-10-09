import { randomUUID } from 'crypto';
import { sync } from 'mkdirp';
import Mime from 'mime-types';
import Multer from 'multer';

import { configuraciones } from '../config/generales';

const obtenerExtension = (nombre: string) => {
  const arr = nombre.split('.');
  return arr[arr.length - 1];
};

// Configuracion para subir los archivos a una carpeta temporal
const almacenamiento = Multer.diskStorage({
  destination: (req, file, cb: any) => {
    const carpeta = `temp/${configuraciones.carpetas.imagenes}`;
    sync(carpeta);
    cb(null, carpeta);
  },
  filename: (req, file, cb) => {
    let extension = Mime.extension(file.mimetype);
    if (extension === 'bin' || extension === 'der') extension = obtenerExtension(file.originalname);
    const nombre = randomUUID() + '.' + extension;
    cb(null, nombre);
  },
});

export const handleFile = Multer({ storage: almacenamiento });

