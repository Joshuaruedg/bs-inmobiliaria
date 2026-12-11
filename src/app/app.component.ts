import { Component, ChangeDetectionStrategy, DestroyRef, DOCUMENT, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { NavbarComponent } from './shared/navbar/navbar.component';
import { FooterComponent } from './shared/footer/footer.component';
import { DEFAULT_DESCRIPTION, SeoService } from './core/seo';
import { currentPropertySlug, track } from './core/analytics';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, NavbarComponent, FooterComponent],
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `<app-navbar /><main><router-outlet /></main><app-footer />`
})
export class AppComponent {

  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  constructor() {
    // Título, descripción, vista previa y enlace canónico de cada página.
    const subscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => this.updateSeo(event.urlAfterRedirects));

    inject(DestroyRef).onDestroy(() => subscription.unsubscribe());

    // Google Analytics: cada clic a WhatsApp, teléfono o correo cuenta como contacto.
    if (isPlatformBrowser(inject(PLATFORM_ID))) {
      inject(DOCUMENT).addEventListener('click', event => this.trackContactClick(event), true);
    }
  }

  private trackContactClick(event: Event): void {
    const link = (event.target as Element | null)?.closest?.('a[href]');
    if (!link) return;

    const href = link.getAttribute('href') ?? '';
    const ubicacion = link.closest('app-navbar') ? 'menu'
      : link.closest('app-footer') ? 'pie_de_pagina'
      : 'contenido';
    const params = {
      ubicacion,
      pagina: location.pathname,
      propiedad: currentPropertySlug()
    };

    if (href.includes('wa.me/')) track('whatsapp_click', params);
    else if (href.startsWith('tel:')) track('phone_click', params);
    else if (href.startsWith('mailto:')) track('email_click', params);
  }

  private updateSeo(url: string): void {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;

    // Las propiedades ponen sus propios datos.
    if (route.data['seo'] === 'custom') return;

    const path = url.split(/[?#]/)[0] || '/';

    this.seo.update({
      title: typeof route.title === 'string' ? route.title : 'BS Inmobiliaria | Puebla',
      description: route.data['description'] ?? DEFAULT_DESCRIPTION,
      path,
      noindex: route.data['noindex'] === true
    });
  }
}
