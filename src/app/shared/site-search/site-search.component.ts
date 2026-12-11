import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  ViewChild,
  inject
} from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { PROPERTIES } from '../../data/properties';
import { Property } from '../../core/models/property.model';
import { SitePage, searchPages, searchProperties } from '../../core/search';
import { track } from '../../core/analytics';

@Component({
  selector: 'app-site-search',
  imports: [FormsModule, RouterLink, CurrencyPipe],
  templateUrl: './site-search.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './site-search.component.scss'
})
export class SiteSearchComponent implements OnChanges {

  @Input() open = false;
  @Output() closed = new EventEmitter<void>();

  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  readonly maxResults = 6;

  readonly suggestions = [
    'Lomas de Angelópolis',
    'Cascatta',
    'Cholula',
    'Departamento',
    'Terreno',
    'Renta'
  ];

  query = '';
  propertyResults: Property[] = [];
  pageResults: SitePage[] = [];

  ngOnChanges(): void {
    if (this.open) {
      this.document.body.style.overflow = 'hidden';
      setTimeout(() => this.searchInput?.nativeElement.focus(), 60);
    } else {
      this.document.body.style.overflow = '';
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) this.close();
  }

  onQueryChange(value: string): void {
    this.query = value;
    this.propertyResults = searchProperties(PROPERTIES, value);
    this.pageResults = searchPages(value).slice(0, 4);
  }

  useSuggestion(value: string): void {
    this.onQueryChange(value);
    this.searchInput?.nativeElement.focus();
  }

  /** Registra la búsqueda en Analytics y cierra el buscador. */
  pick(destino: string): void {
    this.trackSearch(destino);
    this.close();
  }

  private trackSearch(destino: string): void {
    const term = this.query.trim();
    if (!term) return;
    track('search', {
      search_term: term,
      resultados: this.propertyResults.length,
      destino
    });
  }

  submit(): void {
    const term = this.query.trim();
    if (!term) return;
    this.trackSearch('enter');

    if (this.propertyResults.length === 0 && this.pageResults.length > 0) {
      const page = this.pageResults[0];
      void this.router.navigate([page.url], { fragment: page.fragment });
    } else {
      void this.router.navigate(['/propiedades'], { queryParams: { q: term } });
    }
    this.close();
  }

  close(): void {
    this.query = '';
    this.propertyResults = [];
    this.pageResults = [];
    this.document.body.style.overflow = '';
    this.closed.emit();
  }

  get hasQuery(): boolean {
    return this.query.trim().length > 0;
  }
}
