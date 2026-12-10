import { Component, ChangeDetectionStrategy, DestroyRef, inject } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { NavbarComponent } from './shared/navbar/navbar.component';
import { FooterComponent } from './shared/footer/footer.component';
import { DEFAULT_DESCRIPTION, SeoService } from './core/seo';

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
