import { Component, HostListener, OnDestroy, inject, DOCUMENT, ChangeDetectionStrategy } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';
import { whatsappLink } from '../../core/whatsapp';
import { SiteSearchComponent } from '../site-search/site-search.component';

@Component({
    selector: 'app-navbar',
    imports: [RouterLink, RouterLinkActive, SiteSearchComponent],
    templateUrl: './navbar.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnDestroy {

  readonly whatsapp = whatsappLink();
  private readonly document = inject(DOCUMENT);

  menuOpen = false;
  searchOpen = false;
  scrolled = false;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled = (this.document.defaultView?.scrollY ?? 0) > 48;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.document.body.style.overflow = this.menuOpen ? 'hidden' : '';
  }

  openSearch(): void {
    this.closeMenu();
    this.searchOpen = true;
  }

  closeMenu(): void {
    this.menuOpen = false;
    this.document.body.style.overflow = '';
  }

  ngOnDestroy(): void {
    this.document.body.style.overflow = '';
  }
}
