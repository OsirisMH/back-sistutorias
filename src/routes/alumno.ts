import { Router } from 'express';
import {
  obtenerListadoAlumnos,
} from '../controllers/alumnos';

import { verificarToken } from '../middlewares';
import { handleFile } from '../utils/multer';

const router = Router();

router.get('/listado', verificarToken, obtenerListadoAlumnos);

export default router;
