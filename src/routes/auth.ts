import { Router } from 'express';
import { checkSchema } from 'express-validator';

import { iniciarSesion, validarSesion } from '../controllers/auth';

import { verificarToken, validarCampos } from '../middlewares';
import { loginSchema } from '../validators/auth';

const router = Router();

router.post('/iniciar-sesion', checkSchema(loginSchema), validarCampos, iniciarSesion);
router.get('/validar-token', verificarToken, validarSesion);

export default router;
