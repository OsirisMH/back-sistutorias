import { Router } from 'express';
import {
  obtenerUsuarios,
  obtenerListadoUsuarios,
  crearUsuario,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario,
  obtenerPersonasDisponibles,
} from '../controllers/usuarios';

import { verificarToken } from '../middlewares';
import { handleFile } from '../utils/multer';
import { checkSchema } from 'express-validator';
import { postUsuarioSchema } from '../validators/usuario';

const router = Router();

router.get('/listado', verificarToken, obtenerListadoUsuarios);
router.get('/personas-disponibles', verificarToken, obtenerPersonasDisponibles);
router.get('/', verificarToken, obtenerUsuarios);
router.get('/:id', verificarToken, obtenerUsuarioPorId);
router.post('/', verificarToken, checkSchema(postUsuarioSchema), handleFile.single('imagen'), crearUsuario);
router.put('/:id', verificarToken, handleFile.single('imagen'), actualizarUsuario);
router.delete('/:id?', verificarToken, eliminarUsuario);

export default router;
