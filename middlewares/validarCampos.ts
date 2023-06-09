import { Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

import { RequestWithSession } from '../interfaces';

export const validarCampos = (req: RequestWithSession, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if ( !errors.isEmpty() )
    return res.status(400).json({
      ok: false,
      error: "Campos inválidos",
      mensaje: errors.formatWith(({ msg }) => msg).mapped(),
    });

  next();
};