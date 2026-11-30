import { Component, OnDestroy, inject, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { PROPERTIES } from '../../data/properties';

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

  readonly property =
    PROPERTIES.find(
      property =>
        property.slug ===
        this.route.snapshot.paramMap.get('slug')
    ) ?? PROPERTIES[0];

  readonly whatsapp =
    `https://wa.me/522221673601?text=${encodeURIComponent(
      `Hola, me interesa la propiedad: ${this.property.title}`
    )}`;

  constructor() {
    // Título y descripción propios de cada propiedad (pestaña y Google).
    const title = `${this.property.title} | BS Inmobiliaria`;
    const description = this.property.description.slice(0, 155);

    inject(Title).setTitle(title);

    this.meta.updateTag({ name: 'description', content: description });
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