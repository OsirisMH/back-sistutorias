import { Router } from 'express';
import {
  obtenerListadoAlumnos, registrarAlumno,
} from '../controllers/alumnos';

import { camposControl, verificarToken } from '../middlewares';

const router = Router();

router.get('/listado', verificarToken, obtenerListadoAlumnos);
router.post('/', verificarToken, camposControl, registrarAlumno);

export default router;
