import chalk from 'chalk';
import nodemailer from 'nodemailer';

import { log } from './logger';
import Servidor from '../models/Servidor';

interface EnviarCorreo {
  destinatario: string;
  asunto: string;
  html?: string;
  attachments?: any[];
}

export const mailer = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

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
        log({ isError: true, title: 'EnviarCorreo', descripcion: error.message, objeto: error });
        logger.error(`Error al enviar correo a ${chalk.bold(destinatario)}`);

        reject(error);
      } else {
        log({ isError: false, title: 'EnviarCorreo', descripcion: 'Correo enviado', objeto: info });
        logger.info(`Correo enviado a ${chalk.bold(destinatario)}`);

        resolve(info);
      }
    });
  });
  return info;
};
