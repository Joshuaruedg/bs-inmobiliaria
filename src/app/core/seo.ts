import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export const SITE_URL = 'https://bsinmobiliaria.com.mx';

export const DEFAULT_IMAGE = '/images/hero/home-hero-poster.jpg';

export const DEFAULT_DESCRIPTION =
  'BS Inmobiliaria: casas, departamentos y terrenos en venta y renta en Puebla, ' +
  'Lomas de Angelópolis, Cascatta y Cholula. Asesoría inmobiliaria certificada.';

export interface SeoPage {
  title: string;
  description: string;
  /** Ruta sin dominio, por ejemplo "/propiedades". */
  path: string;
  image?: string;
  type?: 'website' | 'article';
  /** Datos estructurados (schema.org) propios de la página. */
  jsonLd?: object | null;
  noindex?: boolean;
}

/** Convierte "/images/x.jpg" en "https://bsinmobiliaria.com.mx/images/x.jpg". */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean === '/' ? '' : clean}` || SITE_URL;
}

/**
 * Título, descripción, vista previa al compartir (WhatsApp, Facebook),
 * enlace canónico y datos estructurados de cada página.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {

  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly document = inject(DOCUMENT);

  update(page: SeoPage): void {
    const url = page.path === '/' ? `${SITE_URL}/` : absoluteUrl(page.path);
    const image = absoluteUrl(page.image ?? DEFAULT_IMAGE);
    const description = page.description.length > 160
      ? `${page.description.slice(0, 157).trimEnd()}…`
      : page.description;

    this.title.setTitle(page.title);

    this.setName('description', description);
    this.setName('robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');

    this.setProperty('og:type', page.type ?? 'website');
    this.setProperty('og:title', page.title);
    this.setProperty('og:description', description);
    this.setProperty('og:url', url);
    this.setProperty('og:image', image);

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', page.title);
    this.setName('twitter:description', description);
    this.setName('twitter:image', image);

    this.setCanonical(url);
    this.setJsonLd(page.jsonLd ?? null);
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(data: object | null): void {
    const id = 'page-jsonld';
    let script = this.document.getElementById(id);

    if (!data) {
      script?.remove();
      return;
    }

    if (!script) {
      script = this.document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('id', id);
      this.document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }
}
