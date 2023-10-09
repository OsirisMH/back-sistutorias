import { Schema } from 'express-validator';

export const postUsuarioSchema: Schema = {
  username: {
    notEmpty: { negated: true, errorMessage: 'El nombre de usuario es obligatorio' },
    isString: { errorMessage: 'El nombre de usuario debe ser una cadena de caracteres' },
  },
  password: {
    notEmpty: { negated: true, errorMessage: 'La contraseña es obligatoria' },
    isString: { errorMessage: 'La contraseña debe ser una cadena de caracteres' },
    isStrongPassword: { errorMessage: 'La contraseña debe tener al menos 8 caracteres, una letra mayúscula, una letra minúscula, un número y un símbolo' },
  },
  correoElectronico: {
    notEmpty: { negated: true, errorMessage: 'El correo electrónico es obligatorio' },
    isString: { errorMessage: 'El correo electrónico debe ser una cadena de caracteres' },
    isEmail: { errorMessage: 'El correo electrónico debe ser una dirección de correo electrónico válida' },
  },
  estatus: {
    notEmpty: { negated: true, errorMessage: 'El estatus es obligatorio' },
    isBoolean: { errorMessage: 'El estatus debe ser un valor booleano' },
  },
  rolId: {
    notEmpty: { negated: true, errorMessage: 'El rol es obligatorio' },
    isInt: { errorMessage: 'El rol debe ser un número entero' },
  },
};
