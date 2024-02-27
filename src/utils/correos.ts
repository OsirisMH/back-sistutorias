import fs from 'fs';
import Handlebars from 'handlebars';

import { enviarCorreo } from './mailer';

export async function bienvenidaUsuario(destinatario: string, nombre: string) {
  try {
    const templateHtml = fs.readFileSync('./src/resources/templates/bienvenida.html', 'utf8');
    const template = Handlebars.compile(templateHtml);
    const renderedHtml = template({ nombre });

    await enviarCorreo({
      destinatario,
      asunto: 'Bienvenido al Sistema de Gestión de Tutorías',
      html: renderedHtml,
    });
    return true;
  } catch {
    return false;
  }
}