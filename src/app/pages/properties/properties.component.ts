import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { PROPERTIES } from '../../data/properties';
import { Property } from '../../core/models/property.model';
import { propertyMatches } from '../../core/search';
import { track } from '../../core/analytics';

type OperationFilter = 'todas' | 'venta' | 'renta';

@Component({
    selector: 'app-properties',
    imports: [
        CommonModule,
        FormsModule,
        RouterLink
    ],
    templateUrl: './properties.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './properties.component.scss'
})
export class PropertiesComponent implements OnInit {

  readonly properties: Property[] = PROPERTIES;

  operationFilter: OperationFilter = 'todas';
  zoneFilter = 'todas';
  sortOrder: 'seleccion' | 'mayor' | 'menor' = 'seleccion';
  readonly pageSize = 12;
  visibleCount = 12;
  typeFilter = 'todos';
  priceRange = 'todos';
  searchText = '';

  readonly priceOptions = [
    { label: 'Cualquier precio', value: 'todos', min: 0, max: 0 },
    { label: 'Hasta $3 M', value: 'hasta-3', min: 0, max: 3000000 },
    { label: '$3 M – $6 M', value: '3-6', min: 3000000, max: 6000000 },
    { label: '$6 M – $10 M', value: '6-10', min: 6000000, max: 10000000 },
    { label: 'Más de $10 M', value: 'mas-10', min: 10000000, max: 0 }
  ];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {}

  ngOnInit(): void {

    // Filtros que llegan desde el buscador de la portada
    const initial = this.route.snapshot.queryParamMap;

    const zona = initial.get('zona');
    if (zona && this.zones.includes(zona)) {
      this.zoneFilter = zona;
    }

    const tipo = initial.get('tipo');
    if (tipo && this.propertyTypes.includes(tipo)) {
      this.typeFilter = tipo;
    }

    const presupuesto = initial.get('presupuesto');
    if (presupuesto && this.priceOptions.some(o => o.value === presupuesto)) {
      this.priceRange = presupuesto;
    }

    this.route.queryParamMap.subscribe(params => {

      const operation =
        params.get('operacion')?.toLowerCase();

      this.operationFilter =
        operation === 'venta' || operation === 'renta'
          ? operation
          : 'todas';

      this.searchText = params.get('q')?.trim() ?? '';

      this.visibleCount = this.pageSize;

    });

  }

  /* =====================================================
     REGRESAR
  ===================================================== */

goBack(): void {
  void this.router.navigateByUrl('/');
}

  /* =====================================================
     ZONAS
  ===================================================== */

  get zones(): string[] {

    return [
      ...new Set(
        this.properties
          .map(property => this.getZone(property))
          .filter(Boolean)
      )
    ].sort();

  }

  /* =====================================================
     TIPOS
  ===================================================== */

  get propertyTypes(): string[] {

    return [
      ...new Set(
        this.properties
          .map(property => this.getType(property))
          .filter(Boolean)
      )
    ].sort();

  }

  /* =====================================================
     FILTRO GENERAL
  ===================================================== */

  get filteredProperties(): Property[] {

    const result = this.properties.filter(property => {

      const operationMatches =
        this.operationFilter === 'todas' ||
        this.getOperation(property) === this.operationFilter;

      const zoneMatches =
        this.zoneFilter === 'todas' ||
        this.getZone(property) === this.zoneFilter;

      const typeMatches =
        this.typeFilter === 'todos' ||
        this.getType(property) === this.typeFilter;

      const range =
        this.priceOptions.find(o => o.value === this.priceRange);
      const price = this.getPrice(property);
      const priceMatches =
        !range ||
        range.value === 'todos' ||
        (
          price >= range.min &&
          (range.max === 0 || price <= range.max)
        );

      const textMatches =
        propertyMatches(property, this.searchText);

      return (
        textMatches &&
        operationMatches &&
        zoneMatches &&
        typeMatches &&
        priceMatches
      );

    });

    if (this.sortOrder === 'mayor') {
      return [...result].sort((a, b) => this.getPrice(b) - this.getPrice(a));
    }

    if (this.sortOrder === 'menor') {
      return [...result].sort((a, b) => this.getPrice(a) - this.getPrice(b));
    }

    return result;

  }

  /* =====================================================
     VENTA / RENTA
  ===================================================== */

  setOperation(
    operation: OperationFilter
  ): void {

    this.operationFilter = operation;
    this.trackFilter('operacion', operation);

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        operacion:
          operation === 'todas'
            ? null
            : operation
      },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });

  }

  trackFilter(filtro: string, valor: string): void {
    track('filtro_catalogo', { filtro, valor });
  }

  clearSearch(): void {

    this.searchText = '';

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: null },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });

  }

  /* =====================================================
     LIMPIAR
  ===================================================== */

  clearFilters(): void {

    this.zoneFilter = 'todas';
    this.typeFilter = 'todos';
    this.priceRange = 'todos';
    this.operationFilter = 'todas';
    this.searchText = '';
    this.visibleCount = this.pageSize;

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
      replaceUrl: true
    });

  }

  /* =====================================================
     DATOS
  ===================================================== */

  getOperation(
    property: Property
  ): 'venta' | 'renta' {

    const operation =
      String(
        property.operation ?? 'Venta'
      )
        .trim()
        .toLowerCase();

    return operation.includes('rent')
      ? 'renta'
      : 'venta';

  }

  getZone(
    property: Property
  ): string {

    return (
      property.zone ??
      property.location ??
      'Puebla'
    );

  }

  getType(
    property: Property
  ): string {

    return (
      property.type ??
      'Casa'
    );

  }

  getPrice(
    property: Property
  ): number {

    return Number(
      property.price ?? 0
    );

  }

  getImage(
    property: Property,
    index: number
  ): string {

    return (
      property.image ??
      property.gallery?.[0] ??
      `images/carrusel/slide-${(index % 3) + 1}.jpg`
    );

  }

  getBedrooms(
    property: Property
  ): number | string {

    return property.bedrooms ?? '-';

  }

  getBathrooms(
    property: Property
  ): number | string {

    return property.bathrooms ?? '-';

  }

  getParking(
    property: Property
  ): number | string {

    return property.parking ?? '-';

  }

  getLandSize(
    property: Property
  ): number | string {

    return property.landSize ?? '-';

  }

  showMore(): void {
    this.visibleCount += this.pageSize;
  }

  isPresale(property: Property): boolean {
    return (
      (property.priceLabel ?? '').toLowerCase().includes('preventa') ||
      property.slug.includes('preventa')
    );
  }

  getPhotoCount(property: Property): number {
    return property.gallery?.length ?? 0;
  }

  getConstruction(
    property: Property
  ): number | string {

    return property.constructionSize ?? '-';

  }

  /* =====================================================
     FALLBACK IMAGEN
  ===================================================== */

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