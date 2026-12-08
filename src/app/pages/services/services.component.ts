import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ServiceCard {
  number: string;
  kicker: string;
  title: string;
  text: string;
  image: string;
  link?: { label: string; url: string };
}

const WHATSAPP = 'https://wa.me/522221673601?text=';

@Component({
    selector: 'app-services',
    imports: [
        RouterLink
    ],
    templateUrl: './services.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './services.component.scss'
})
export class ServicesComponent {

  active = 0;

  setActive(index: number): void {
    this.active = index;
  }

  readonly services: ServiceCard[] = [
    {
      number: '01', kicker: 'Comprar', title: 'Compra de propiedades',
      text: 'Buscamos, filtramos y analizamos opciones que se ajusten a tu presupuesto, zona, estilo de vida y objetivos.',
      image: 'images/propiedades/residencia-jardin-interior-lomas-iii/01-sala-doble-altura.jpg'
    },
    {
      number: '02', kicker: 'Vender', title: 'Venta y promoción',
      text: 'Presentamos tu propiedad con contenido profesional, estrategia comercial y seguimiento puntual a prospectos.',
      image: 'images/propiedades/residencia-frente-area-verde-lomas-i/principal.jpg',
      link: { label: 'Cómo vender con nosotros', url: '/vende-con-nosotros' }
    },
    {
      number: '03', kicker: 'Acompañamiento', title: 'Asesoría documental',
      text: 'Te ayudamos a revisar el proceso, identificar requisitos y avanzar con mayor claridad y seguridad.',
      image: 'images/propiedades/residencia-estudio-lomas-ii/09-estudio.jpg'
    },
    {
      number: '04', kicker: 'Inversión', title: 'Inversión inmobiliaria',
      text: 'Evaluamos oportunidades por ubicación, precio, demanda, entorno y potencial de crecimiento.',
      image: 'images/propiedades/penthouse-amueblado-sonata/06-vista-volcanes.jpg'
    },
    {
      number: '05', kicker: 'Rentar', title: 'Renta de propiedades',
      text: 'Promovemos tu propiedad en renta, filtramos a los interesados y te acompañamos con el contrato y la entrega del inmueble.',
      image: 'images/propiedades/casas-preventa-lomas-iii/09-recamara-principal.jpg'
    },
    {
      number: '06', kicker: 'Construcción', title: 'Construcción y desarrollo residencial',
      text: 'Acompañamos proyectos residenciales desde el terreno y la planeación hasta la obra terminada, lista para habitar o vender.',
      image: 'images/propiedades/residencia-vista-volcanes-lomas-iii/principal.jpg'
    },
    {
      number: '07', kicker: 'Desarrollos', title: 'Comercialización de desarrollos inmobiliarios',
      text: 'Diseñamos la estrategia de venta de desarrollos y preventas: precios, presentación, promoción y atención a compradores.',
      image: 'images/propiedades/penthouse-amueblado-sonata/24-amenidades-terraza.jpg'
    }
  ];

  whatsappFor(service: ServiceCard): string {
    return WHATSAPP + encodeURIComponent(
      `Hola, me interesa el servicio de ${service.title.toLowerCase()} de BS Inmobiliaria.`
    );
  }
}
