import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.SECRET_KEY || 'secret';

export function generarJWT(payload: any) {
  const token = jwt.sign(payload, SECRET_KEY);
  return token;
}

export function validarJWT(token: string = '') {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (err) {
    return null;
  }
}
