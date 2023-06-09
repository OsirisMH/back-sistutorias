import { Router } from 'express';

import { iniciarSesion, validarSesion } from '../controllers/auth';

import verificarToken from '../middlewares/validarToken';
import { checkSchema } from 'express-validator';

import { validarCampos } from '../middlewares/validarCampos';
import { loginSchema } from '../validators/auth';

const router = Router();

router.post('/iniciar-sesion', checkSchema(loginSchema), validarCampos, iniciarSesion);
router.get('/validar-token', verificarToken, validarSesion);

export default router;
