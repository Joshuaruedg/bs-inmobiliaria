import { Component, OnDestroy, inject, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { PROPERTIES } from '../../data/properties';
import { Property } from '../../core/models/property.model';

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

    this.whatsapp =
      `https://wa.me/522221673601?text=${encodeURIComponent(
        `Hola, me interesa la propiedad: ${this.property.title}`
      )}`;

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