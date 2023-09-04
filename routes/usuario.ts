import { Router } from 'express';
import {
  obtenerUsuarios,
  obtenerListadoUsuarios,
  crearUsuario,
} from '../controllers/usuarios';

import { verificarToken } from '../middlewares';
import { handleFile } from '../utils/multer';

const router = Router();

router.get('/', verificarToken, obtenerUsuarios);
router.get('/listado', verificarToken, obtenerListadoUsuarios);
router.post('/', verificarToken, handleFile.single('imagen'), crearUsuario);

export default router;
