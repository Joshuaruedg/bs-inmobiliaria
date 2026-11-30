import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-not-found',
    imports: [RouterLink],
    template: `
    <section class="not-found">
      <div class="container not-found__inner">
        <span class="not-found__code">404</span>
        <h1>Esta página no existe</h1>
        <p>
          Es posible que la dirección haya cambiado o que la propiedad
          ya no esté disponible.
        </p>
        <div class="not-found__actions">
          <a routerLink="/propiedades" class="not-found__button primary">
            Ver propiedades
          </a>
          <a routerLink="/" class="not-found__button">
            Ir al inicio
          </a>
        </div>
      </div>
    </section>
  `,
    changeDetection: ChangeDetectionStrategy.Eager,
    styles: `
    .not-found {
      min-height: 70vh;
      display: grid;
      place-items: center;
      padding: 160px 0 96px;
      background: var(--bs-soft);
      text-align: center;
    }

    .not-found__code {
      display: block;
      font-family: var(--font-display);
      font-size: clamp(72px, 12vw, 140px);
      line-height: 1;
      color: var(--bs-gold);
    }

    h1 {
      margin: 12px 0;
      font-family: var(--font-display);
      font-size: clamp(32px, 4vw, 48px);
      font-weight: 500;
      color: var(--bs-navy);
    }

    p {
      max-width: 520px;
      margin: 0 auto 32px;
      color: var(--bs-muted);
      line-height: 1.7;
    }

    .not-found__actions {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
    }

    .not-found__button {
      padding: 14px 28px;
      border: 1px solid var(--bs-navy);
      color: var(--bs-navy);
      font-size: 13px;
      font-weight: 600;
      letter-spacing: .12em;
      text-transform: uppercase;
      transition: background .2s ease, color .2s ease;
    }

    .not-found__button.primary,
    .not-found__button:hover {
      background: var(--bs-navy);
      color: var(--bs-white);
    }
  `
})
export class NotFoundComponent {}
