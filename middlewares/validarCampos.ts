import { Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

import { RequestWithSession } from '../interfaces';

export const validarCampos = (req: RequestWithSession, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if ( !errors.isEmpty() )
    return res.status(400).json(errors);

  next();
};