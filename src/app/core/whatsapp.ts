export const WHATSAPP_NUMBER = '522221673601';

export interface WhatsAppMessage {
  /** Datos que el cliente ya escribió (formulario de contacto). */
  nombre?: string;
  telefono?: string;
  correo?: string;
  /** Qué busca: "Comprar una propiedad", un servicio, etc. */
  interes?: string;
  /** Mensaje libre del cliente. */
  mensaje?: string;
  /** Propiedad desde la que escribe. */
  propiedad?: { titulo: string; precio?: string; url: string };
}

const CLOSING = 'Quedo pendiente de su respuesta. ¡Muchas gracias!';

/**
 * Arma el mensaje de WhatsApp con el formato de BS Inmobiliaria.
 * Solo incluye los datos que existen; si falta el nombre,
 * deja el espacio para que el cliente lo escriba antes de enviar.
 */
export function whatsappText(data: WhatsAppMessage = {}): string {
  const nombre = data.nombre?.trim();
  const telefono = data.telefono?.trim();
  const correo = data.correo?.trim();
  const interes = data.interes?.trim();
  const mensaje = data.mensaje?.trim();

  const lines: string[] = ['Hola, BS Inmobiliaria 👋', ''];

  if (data.propiedad) {
    lines.push(
      nombre
        ? `Soy *${nombre}*. Me interesa esta propiedad y me gustaría recibir más información:`
        : 'Me interesa esta propiedad y me gustaría recibir más información:',
      '',
      `🏡 *${data.propiedad.titulo}*`
    );
    if (data.propiedad.precio) lines.push(`💰 ${data.propiedad.precio}`);
    lines.push(`🔗 ${data.propiedad.url}`);
  } else {
    lines.push(
      nombre
        ? `Soy *${nombre}* y me gustaría recibir asesoría personalizada.`
        : 'Me gustaría recibir asesoría personalizada.',
      '',
      `✨ *Me interesa:* ${interes ?? ''}`
    );
    if (mensaje) lines.push(`💬 *Detalles:* ${mensaje}`);
  }

  if (telefono || correo) {
    lines.push('');
    if (telefono) lines.push(`📱 ${telefono}`);
    if (correo) lines.push(`✉️ ${correo}`);
  }

  if (!nombre) {
    lines.push('', '👤 *Mi nombre:* ');
  }

  lines.push('', CLOSING);

  return lines.join('\n');
}

export function whatsappLink(data: WhatsAppMessage = {}): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText(data))}`;
}
