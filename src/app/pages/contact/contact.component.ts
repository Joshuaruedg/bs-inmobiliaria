import { Component, ChangeDetectionStrategy } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-contact',
    imports: [
    FormsModule,
    RouterLink
],
    templateUrl: './contact.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './contact.component.scss'
})
export class ContactComponent {

  // Horario: lunes a viernes 9:00–18:00, sábado 9:00–16:00 (hora de Puebla).
  readonly todayGroup: 'weekday' | 'saturday' | 'sunday';
  readonly isOpen: boolean;
  readonly statusText: string;

  constructor() {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Mexico_City',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23'
    }).formatToParts(new Date());

    const get = (type: string) => parts.find(part => part.type === type)?.value ?? '';
    const day = get('weekday');
    const minutes = Number(get('hour')) * 60 + Number(get('minute'));

    this.todayGroup =
      day === 'Sun' ? 'sunday' : day === 'Sat' ? 'saturday' : 'weekday';

    const closesAt =
      this.todayGroup === 'weekday' ? 18 * 60 :
      this.todayGroup === 'saturday' ? 16 * 60 : 0;

    this.isOpen = minutes >= 9 * 60 && minutes < closesAt;

    if (this.isOpen) {
      this.statusText =
        `Abierto ahora · hasta las ${closesAt / 60}:00`;
    } else if (this.todayGroup !== 'sunday' && minutes < 9 * 60) {
      this.statusText = 'Cerrado · abrimos hoy a las 9:00';
    } else if (this.todayGroup === 'saturday' || this.todayGroup === 'sunday') {
      this.statusText = 'Cerrado · abrimos el lunes a las 9:00';
    } else {
      this.statusText = day === 'Fri'
        ? 'Cerrado · abrimos el sábado a las 9:00'
        : 'Cerrado · abrimos mañana a las 9:00';
    }
  }

  name = '';
  phone = '';
  email = '';
  interest = 'Comprar una propiedad';
  message = '';

  readonly interests = [
    'Comprar una propiedad',
    'Vender una propiedad',
    'Rentar una propiedad',
    'Publicar mi propiedad',
    'Invertir en preventa',
    'Invertir en una propiedad',
    'Solicitar valoración de mi propiedad',
    'Agendar una visita',
    'Recibir asesoría inmobiliaria',
    'Otra consulta'
  ];

  sendWhatsApp(): void {

    const text = [
      'Hola, BS Inmobiliaria.',
      '',
      'Me gustaría recibir asesoría.',
      '',
      `Nombre: ${this.name || 'No indicado'}`,
      `Teléfono: ${this.phone || 'No indicado'}`,
      `Correo: ${this.email || 'No indicado'}`,
      `Interés: ${this.interest}`,
      `Mensaje: ${this.message || 'Sin mensaje adicional'}`
    ].join('\n');

    const url =
      `https://wa.me/522221673601?text=${encodeURIComponent(text)}`;

    window.open(
      url,
      '_blank',
      'noopener,noreferrer'
    );
  }
}
