import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sell',
  imports: [RouterLink],
  templateUrl: './sell.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './sell.component.scss'
})
export class SellComponent {

  readonly whatsapp =
    `https://wa.me/522221673601?text=${encodeURIComponent(
      'Hola, quiero vender mi propiedad con BS Inmobiliaria.'
    )}`;

  readonly pillars = [
    {
      number: '01',
      title: 'Precio con fundamento',
      text: 'Analizamos zona, características y propiedades similares para proponer un precio competitivo y realista.'
    },
    {
      number: '02',
      title: 'Presentación profesional',
      text: 'Fotografía, video y una ficha cuidada que muestran lo mejor de tu propiedad desde el primer vistazo.'
    },
    {
      number: '03',
      title: 'Promoción dirigida',
      text: 'Difusión en nuestro sitio, redes sociales y contactos, enfocada en compradores con interés real.'
    },
    {
      number: '04',
      title: 'Acompañamiento hasta la firma',
      text: 'Coordinamos visitas, negociación, documentación y notaría para que avances con seguridad.'
    }
  ];

  readonly steps = [
    {
      title: 'Primera reunión',
      text: 'Conocemos tu propiedad, tus tiempos y lo que esperas de la venta.'
    },
    {
      title: 'Opinión de valor',
      text: 'Te presentamos un análisis del mercado y una propuesta de precio.'
    },
    {
      title: 'Revisión de documentos',
      text: 'Verificamos la documentación para evitar retrasos al momento de vender.'
    },
    {
      title: 'Fotos, video y ficha',
      text: 'Preparamos el material con el que se presentará tu propiedad.'
    },
    {
      title: 'Promoción y visitas',
      text: 'Publicamos, atendemos a los interesados y acompañamos cada visita.'
    },
    {
      title: 'Negociación y cierre',
      text: 'Te apoyamos en la negociación y coordinamos la firma ante notario.'
    }
  ];

  readonly documents = [
    'Escritura de la propiedad',
    'Identificación oficial vigente',
    'Boleta predial al corriente',
    'Recibo de agua al corriente',
    'Planos o medidas de la propiedad (si los tienes)',
    'Estado de cuenta del crédito, si la propiedad aún tiene hipoteca'
  ];

  readonly faqs = [
    {
      question: '¿Cuánto tarda en venderse una propiedad?',
      answer: 'Depende de la zona, el precio y el tipo de inmueble. En la primera reunión te damos una estimación con base en propiedades similares.'
    },
    {
      question: '¿Cuánto cuesta vender con BS Inmobiliaria?',
      answer: 'Te explicamos con claridad nuestros honorarios desde la primera reunión, antes de que tomes cualquier decisión.'
    },
    {
      question: '¿Puedo vender si mi propiedad todavía tiene crédito hipotecario?',
      answer: 'Sí. Revisamos tu caso y coordinamos con el banco y la notaría para liquidar el crédito como parte de la operación.'
    },
    {
      question: '¿Tengo que estar presente en las visitas?',
      answer: 'No es necesario. Nosotros atendemos y acompañamos a los interesados, y te mantenemos informado de cada visita.'
    }
  ];
}
