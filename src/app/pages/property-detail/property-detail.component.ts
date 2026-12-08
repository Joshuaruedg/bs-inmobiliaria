import { Component, OnDestroy, inject, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { PROPERTIES } from '../../data/properties';
import { Property } from '../../core/models/property.model';
import { whatsappLink } from '../../core/whatsapp';

const DEFAULT_DESCRIPTION =
  'BS Inmobiliaria. Propiedades en venta y renta en Puebla, Cholula y Lomas de Angelópolis.';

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
export class PropertyDetailComponent implements OnDestroy {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly meta = inject(Meta);

  private readonly title = inject(Title);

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

    // Título y descripción propios de cada propiedad (pestaña y Google).
    this.title.setTitle(`${this.property.title} | BS Inmobiliaria`);
    this.meta.updateTag({
      name: 'description',
      content: this.property.description.slice(0, 155)
    });
  }

  ngOnDestroy(): void {
    // Al salir del detalle se restaura la descripción general del sitio.
    this.meta.updateTag({ name: 'description', content: DEFAULT_DESCRIPTION });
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