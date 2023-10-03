import fs from 'fs';
import Handlebars from 'handlebars';

import { enviarCorreo } from './mailer';

export function bienvenidaUsuario(destinatario: string, nombre: string) {
  const templateHtml = fs.readFileSync('./resources/templates/bienvenida.html', 'utf8');
  const template = Handlebars.compile(templateHtml);
  const renderedHtml = template({ nombre });

  enviarCorreo({
    destinatario,
    asunto: 'Bienvenido al Sistema de Gestión de Tutorías',
    html: renderedHtml,
  });
}