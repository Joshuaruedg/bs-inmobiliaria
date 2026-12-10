import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';

import { PROPERTIES } from './data/properties';

/**
 * Páginas que se pre-generan como HTML al hacer el build.
 * Cada propiedad de data/properties.ts obtiene su propia página,
 * así Google, ChatGPT y Claude pueden leerla sin ejecutar JavaScript.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'propiedades/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return PROPERTIES.map(property => ({ slug: property.slug }));
    },
    fallback: PrerenderFallback.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
