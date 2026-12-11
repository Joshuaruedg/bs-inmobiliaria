import { CanMatchFn, Routes } from '@angular/router';

import { PROPERTIES } from './data/properties';

/** Solo abre el detalle si la propiedad existe; si no, cae en la página 404. */
const propertyExists: CanMatchFn = (_route, segments) =>
  PROPERTIES.some(property => property.slug === segments[1]?.path);

export const routes: Routes = [
  {
    path: '',
    title: 'BS Inmobiliaria | Casas y departamentos en Puebla',
    data: { description: 'Casas, departamentos y terrenos en venta y renta en Puebla, Lomas de Angelópolis, Cascatta y Cholula. Asesoría inmobiliaria certificada con BS Inmobiliaria.' },
    loadComponent: () =>
      import('./pages/home/home.component')
        .then(m => m.HomeComponent)
  },

  {
    path: 'propiedades',
    title: 'Propiedades en venta y renta | BS Inmobiliaria',
    data: { description: 'Catálogo de casas, departamentos, terrenos y locales en venta y renta en Puebla, Lomas de Angelópolis, Cascatta y Cholula. Filtra por zona, tipo y presupuesto.' },
    loadComponent: () =>
      import('./pages/properties/properties.component')
        .then(m => m.PropertiesComponent)
  },

  {
    path: 'propiedades/:slug',
    canMatch: [propertyExists],
    // Título, descripción y datos los pone la propia página de la propiedad.
    data: { seo: 'custom' },
    loadComponent: () =>
      import('./pages/property-detail/property-detail.component')
        .then(m => m.PropertyDetailComponent)
  },

  {
    path: 'descubrir',
    title: 'Descubre Puebla | BS Inmobiliaria',
    data: { description: 'Descubre Puebla: zonas para vivir, guía para compradores e inversión inmobiliaria, explicadas por BS Inmobiliaria.' },
    loadComponent: () =>
      import('./pages/discover/discover.component')
        .then(m => m.DiscoverComponent)
  },

  {
    path: 'descubrir/vivir-en-puebla',
    title: 'Vivir en Puebla | BS Inmobiliaria',
    data: { description: 'Por qué vivir en Puebla: calidad de vida, servicios, educación y las mejores zonas residenciales de la ciudad.' },
    loadComponent: () =>
      import('./pages/discover/vivir-puebla/vivir-puebla.component')
        .then(m => m.VivirPueblaComponent)
  },

  {
    path: 'descubrir/zonas-destacadas',
    title: 'Zonas destacadas de Puebla | BS Inmobiliaria',
    data: { description: 'Conoce las zonas residenciales más buscadas de Puebla: Lomas de Angelópolis, Cholula, Atlixcáyotl y Cuautlancingo.' },
    loadComponent: () =>
      import('./pages/discover/zonas-destacadas/zonas-destacadas.component')
        .then(m => m.ZonasDestacadasComponent)
  },

  {
    path: 'descubrir/guia-compradores',
    title: 'Guía para compradores | BS Inmobiliaria',
    data: { description: 'Guía paso a paso para comprar casa en Puebla con seguridad: presupuesto, créditos, documentos y escrituración.' },
    loadComponent: () =>
      import('./pages/discover/guia-compradores/guia-compradores.component')
        .then(m => m.GuiaCompradoresComponent)
  },

  {
    path: 'descubrir/inversion-inmobiliaria',
    title: 'Inversión inmobiliaria en Puebla | BS Inmobiliaria',
    data: { description: 'Inversión inmobiliaria en Puebla: plusvalía, rentas y oportunidades en Lomas de Angelópolis y zonas en crecimiento.' },
    loadComponent: () =>
      import('./pages/discover/inversion-inmobiliaria/inversion-inmobiliaria.component')
        .then(m => m.InversionInmobiliariaComponent)
  },

  {
    path: 'servicios',
    title: 'Servicios | BS Inmobiliaria',
    data: { description: 'Compra, venta, renta, asesoría documental, inversión y comercialización de desarrollos inmobiliarios en Puebla con BS Inmobiliaria.' },
    loadComponent: () =>
      import('./pages/services/services.component')
        .then(m => m.ServicesComponent)
  },

  {
    path: 'contacto',
    title: 'Contacto | BS Inmobiliaria',
    data: { description: 'Contacta a BS Inmobiliaria por WhatsApp al 222 167 3601 o por correo. Atención de lunes a sábado en Puebla.' },
    loadComponent: () =>
      import('./pages/contact/contact.component')
        .then(m => m.ContactComponent)
  },

  {
    path: 'sobre-nosotros/bs-inmobiliaria',
    title: 'Sobre nosotros | BS Inmobiliaria',
    data: { description: 'Conoce a BS Inmobiliaria y a su fundadora Xochitl Ramírez Arias, asesora inmobiliaria certificada en Puebla.' },
    loadComponent: () =>
      import('./pages/about-bs/about-bs.component')
        .then(m => m.AboutBsComponent)
  },

  {
    path: 'vende-con-nosotros',
    title: 'Vende tu propiedad con nosotros | BS Inmobiliaria',
    data: { description: 'Vende tu casa o departamento en Puebla con BS Inmobiliaria: valuación, promoción profesional y acompañamiento hasta la firma.' },
    loadComponent: () =>
      import('./pages/sell/sell.component')
        .then(m => m.SellComponent)
  },
  {
    path: 'aviso-de-privacidad',
    title: 'Aviso de privacidad | BS Inmobiliaria',
    data: { description: 'Aviso de privacidad de BS Inmobiliaria: qué datos recabamos, para qué los usamos, uso de cookies y Google Analytics, y cómo ejercer tus derechos ARCO.' },
    loadComponent: () =>
      import('./pages/privacy/privacy.component')
        .then(m => m.PrivacyComponent)
  },
  {
    path: '**',
    title: 'Página no encontrada | BS Inmobiliaria',
    data: { description: 'La página que buscas no existe. Consulta el catálogo de propiedades de BS Inmobiliaria.', noindex: true },
    loadComponent: () =>
      import('./pages/not-found/not-found.component')
        .then(m => m.NotFoundComponent)
  }
];