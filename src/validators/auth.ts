import { PASSWORD_OBLIGATORIO, PASSWORD_STRING, USERNAME_OBLIGATORIO, USERNAME_STRING } from '../config/mensajes';

export const loginSchema = {
  username: {
    notEmpty: { negated: true, errorMessage: USERNAME_OBLIGATORIO },
    isString: { errorMessage: USERNAME_STRING },
  },
  password: {
    notEmpty: { negated: true, errorMessage: PASSWORD_OBLIGATORIO },
    isString: { errorMessage: PASSWORD_STRING },
  },
};
