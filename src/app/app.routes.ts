import { CanMatchFn, Routes } from '@angular/router';

import { PROPERTIES } from './data/properties';

/** Solo abre el detalle si la propiedad existe; si no, cae en la página 404. */
const propertyExists: CanMatchFn = (_route, segments) =>
  PROPERTIES.some(property => property.slug === segments[1]?.path);

export const routes: Routes = [
  {
    path: '',
    title: 'BS Inmobiliaria | Casas y departamentos en Puebla',
    loadComponent: () =>
      import('./pages/home/home.component')
        .then(m => m.HomeComponent)
  },

  {
    path: 'propiedades',
    title: 'Propiedades en venta y renta | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/properties/properties.component')
        .then(m => m.PropertiesComponent)
  },

  {
    path: 'propiedades/:slug',
    canMatch: [propertyExists],
    loadComponent: () =>
      import('./pages/property-detail/property-detail.component')
        .then(m => m.PropertyDetailComponent)
  },

  {
    path: 'descubrir',
    title: 'Descubre Puebla | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/discover/discover.component')
        .then(m => m.DiscoverComponent)
  },

  {
    path: 'descubrir/vivir-en-puebla',
    title: 'Vivir en Puebla | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/discover/vivir-puebla/vivir-puebla.component')
        .then(m => m.VivirPueblaComponent)
  },

  {
    path: 'descubrir/zonas-destacadas',
    title: 'Zonas destacadas de Puebla | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/discover/zonas-destacadas/zonas-destacadas.component')
        .then(m => m.ZonasDestacadasComponent)
  },

  {
    path: 'descubrir/guia-compradores',
    title: 'Guía para compradores | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/discover/guia-compradores/guia-compradores.component')
        .then(m => m.GuiaCompradoresComponent)
  },

  {
    path: 'descubrir/inversion-inmobiliaria',
    title: 'Inversión inmobiliaria en Puebla | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/discover/inversion-inmobiliaria/inversion-inmobiliaria.component')
        .then(m => m.InversionInmobiliariaComponent)
  },

  {
    path: 'servicios',
    title: 'Servicios | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/services/services.component')
        .then(m => m.ServicesComponent)
  },

  {
    path: 'contacto',
    title: 'Contacto | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/contact/contact.component')
        .then(m => m.ContactComponent)
  },

  {
    path: 'sobre-nosotros/bs-inmobiliaria',
    title: 'Sobre nosotros | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/about-bs/about-bs.component')
        .then(m => m.AboutBsComponent)
  },

  {
    path: 'vende-con-nosotros',
    title: 'Vende tu propiedad con nosotros | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/sell/sell.component')
        .then(m => m.SellComponent)
  },
  {
    path: '**',
    title: 'Página no encontrada | BS Inmobiliaria',
    loadComponent: () =>
      import('./pages/not-found/not-found.component')
        .then(m => m.NotFoundComponent)
  }
];