import { Router } from 'express';
import {
  obtenerUsuarios,
  obtenerListadoUsuarios,
  crearUsuario,
} from '../controllers/usuarios';

import { verificarToken } from '../middlewares';

const router = Router();

router.get('/', verificarToken, obtenerUsuarios);
router.get('/listado', verificarToken, obtenerListadoUsuarios);
router.post('/', verificarToken, crearUsuario);

export default router;
