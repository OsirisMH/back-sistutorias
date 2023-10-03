import chalk from 'chalk';

import { log } from './logger';
import Servidor from '../models/Servidor';

interface EnviarCorreo {
  destinatario: string;
  asunto: string;
  html?: string;
  attachments?: any[];
}

export const enviarCorreo = async ({ destinatario, asunto, html, attachments }: EnviarCorreo) => {
  const info = await new Promise((resolve, reject) => {
    Servidor.mailer.sendMail({
      from: `"Sistema de Gestión de Tutorías" <${process.env.EMAIL_USER}>`,
      to: destinatario,
      subject: asunto,
      html,
      attachments
    }, (error, info) => {
      if (error) {
        log(true, `Error al enviar correo a ${destinatario}`, error);
        logger.error(`Error al enviar correo a ${chalk.bold(destinatario)}`);

        reject(error);
      } else {
        log(false, 'EnviarCorreo', `Correo enviado a ${destinatario}`);
        logger.info(`Correo enviado a ${chalk.bold(destinatario)}`);

        resolve(info);
      }
    });
  });
  return info;
};
