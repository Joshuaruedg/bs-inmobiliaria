import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { PROPERTIES } from '../../data/properties';
import { Property } from '../../core/models/property.model';
import { whatsappLink } from '../../core/whatsapp';
import { SITE_URL, SeoService, absoluteUrl } from '../../core/seo';

@Component({
    selector: 'app-property-detail',
    imports: [
        CurrencyPipe,
        RouterLink
    ],
    templateUrl: './property-detail.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './property-detail.component.scss'
})
export class PropertyDetailComponent {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  property: Property = PROPERTIES[0];
  whatsapp = '';
  showAllPhotos = false;

  constructor() {
    // Se actualiza cada vez que cambia la dirección (también al ir
    // de una propiedad a otra con los botones atrás / adelante).
    this.route.paramMap
      .pipe(takeUntilDestroyed())
      .subscribe(params => this.showProperty(params.get('slug')));
  }

  private showProperty(slug: string | null): void {
    this.property =
      PROPERTIES.find(property => property.slug === slug) ?? PROPERTIES[0];

    this.showAllPhotos = false;

    const price = new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0
    }).format(this.property.price);

    this.whatsapp =
      whatsappLink({
        propiedad: {
          titulo: this.property.title,
          precio: this.property.operation === 'Renta' ? `${price} MXN al mes` : `${price} MXN`,
          url: `https://bsinmobiliaria.com.mx/propiedades/${this.property.slug}`
        }
      });

    // Título, descripción, vista previa al compartir y datos
    // estructurados propios de cada propiedad (Google y asistentes de IA).
    const property = this.property;
    const path = `/propiedades/${property.slug}`;
    const operation = property.operation === 'Renta' ? 'en renta' : 'en venta';

    this.seo.update({
      title: `${property.title} | BS Inmobiliaria`,
      description: `${price} MXN${property.operation === 'Renta' ? ' al mes' : ''} · ${property.description}`,
      path,
      image: property.image,
      type: 'article',
      jsonLd: this.listingSchema(property, path, operation)
    });
  }

  /** Ficha schema.org de la propiedad. */
  private listingSchema(property: Property, path: string, operation: string): object {
    const url = `${SITE_URL}${path}`;
    const images = [...new Set([property.image, ...(property.gallery ?? [])])]
      .slice(0, 8)
      .map(image => absoluteUrl(image));

    const residenceType: Record<Property['type'], string> = {
      'Casa': 'SingleFamilyResidence',
      'Departamento': 'Apartment',
      'Terreno': 'Place',
      'Local comercial': 'Place',
      'Bodega': 'Place'
    };

    const place: Record<string, unknown> = {
      '@type': residenceType[property.type] ?? 'Place',
      name: property.title,
      address: {
        '@type': 'PostalAddress',
        streetAddress: property.location,
        addressLocality: property.zone,
        addressRegion: 'Puebla',
        addressCountry: 'MX'
      }
    };

    if (property.bedrooms) place['numberOfBedrooms'] = property.bedrooms;
    if (property.bathrooms) place['numberOfBathroomsTotal'] = property.bathrooms;
    if (property.constructionSize) {
      place['floorSize'] = { '@type': 'QuantitativeValue', value: property.constructionSize, unitCode: 'MTK' };
    }

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'RealEstateListing',
          '@id': `${url}#listing`,
          url,
          name: property.title,
          description: property.description,
          image: images,
          about: place,
          offers: {
            '@type': 'Offer',
            price: property.price,
            priceCurrency: 'MXN',
            availability: 'https://schema.org/InStock',
            businessFunction: property.operation === 'Renta'
              ? 'https://purl.org/goodrelations/v1#LeaseOut'
              : 'https://purl.org/goodrelations/v1#Sell',
            seller: { '@id': `${SITE_URL}/#organization` }
          },
          keywords: `${property.type} ${operation}, ${property.zone}, Puebla`
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Propiedades', item: `${SITE_URL}/propiedades` },
            { '@type': 'ListItem', position: 3, name: property.title, item: url }
          ]
        }
      ]
    };
  }

  goToCatalog(): void {
    void this.router.navigate(['/propiedades']);
  }

  imageError(
    event: Event,
    index: number
  ): void {

    const image =
      event.target as HTMLImageElement;

    image.onerror = null;

    image.src =
      `images/carrusel/slide-${(index % 3) + 1}.jpg`;
  }
}