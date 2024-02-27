import { Router } from 'express';

import { verificarToken } from '../middlewares';
import { obtenerCarreras, obtenerGrupos } from '../controllers/escuela';

const router = Router();

router.get('/carreras', verificarToken, obtenerCarreras);
router.get('/grupos-academicos', verificarToken, obtenerGrupos);

export default router;
