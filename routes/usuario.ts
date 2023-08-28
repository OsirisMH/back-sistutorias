import { Router } from 'express';
import {
  obtenerUsuarios,
  obtenerListadoUsuarios,
  crearUsuario,
} from '../controllers/usuarios';

const router = Router();

router.get('/', obtenerUsuarios);
router.get('/listado', obtenerListadoUsuarios);
router.post('/', crearUsuario);

export default router;
