import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Legal</span>
        <h1>Aviso de privacidad</h1>
        <p>Cómo cuidamos y usamos la información que nos compartes.</p>
      </div>
    </section>

    <section class="legal">
      <div class="container legal__body">

        <h2>Responsable de tus datos</h2>
        <p>
          BS Inmobiliaria, representada por Xochitl Ramírez Arias, con domicilio en
          Puebla, Puebla, México, es responsable del uso y protección de tus datos
          personales. Puedes contactarnos en
          <a href="mailto:contacto@bsinmobiliaria.com.mx">contacto&#64;bsinmobiliaria.com.mx</a>
          o al WhatsApp <a href="https://wa.me/522221673601">222 167 3601</a>.
        </p>

        <h2>Qué datos recabamos</h2>
        <p>
          Nombre, teléfono, correo electrónico y la información que nos compartas
          sobre la propiedad que buscas o deseas vender, cuando nos escribes por
          WhatsApp, correo o el formulario de contacto. No solicitamos datos
          sensibles.
        </p>

        <h2>Para qué los usamos</h2>
        <ul>
          <li>Atender tu solicitud y darte asesoría inmobiliaria.</li>
          <li>Enviarte información de propiedades que coincidan con lo que buscas.</li>
          <li>Dar seguimiento a citas, visitas y trámites de compra, venta o renta.</li>
        </ul>
        <p>
          De forma secundaria, podemos enviarte información de nuevas propiedades y
          promociones. Si no lo deseas, indícalo por cualquiera de nuestros medios
          de contacto.
        </p>

        <h2>Cookies y Google Analytics</h2>
        <p>
          Este sitio usa Google Analytics, un servicio de Google que utiliza cookies
          para medir de forma estadística cómo se usa el sitio: páginas visitadas,
          tiempo de visita, ciudad aproximada, tipo de dispositivo y la red social o
          buscador desde el que llegas. Esta información no te identifica
          personalmente y nos ayuda a mejorar el sitio y nuestras campañas. Puedes
          bloquear o eliminar las cookies desde la configuración de tu navegador.
        </p>

        <h2>Con quién compartimos tus datos</h2>
        <p>
          No vendemos ni rentamos tus datos. Solo podrían compartirse con notarías,
          instituciones de crédito o la contraparte de una operación cuando sea
          necesario para concretar el trámite que solicitaste, o cuando lo exija
          una autoridad.
        </p>

        <h2>Tus derechos (ARCO)</h2>
        <p>
          Puedes acceder, rectificar o cancelar tus datos, u oponerte a su uso,
          así como revocar tu consentimiento, enviando tu solicitud a
          <a href="mailto:contacto@bsinmobiliaria.com.mx">contacto&#64;bsinmobiliaria.com.mx</a>
          con tu nombre y el derecho que deseas ejercer. Te responderemos en un
          plazo máximo de 20 días hábiles.
        </p>

        <h2>Cambios a este aviso</h2>
        <p>
          Cualquier cambio a este aviso se publicará en esta misma página.
        </p>

        <p class="legal__date">Última actualización: diciembre de 2026.</p>

        <a routerLink="/contacto" class="legal__back">← Ir a contacto</a>
      </div>
    </section>
  `,
  styles: `
    .legal { padding: 72px 0 110px; background: #fff; }
    .legal__body { max-width: 820px; }
    h2 {
      margin: 42px 0 12px;
      color: var(--bs-navy);
      font-family: var(--font-display);
      font-size: 1.9rem;
      font-weight: 500;
    }
    h2:first-child { margin-top: 0; }
    p, li { color: #4a5866; font-size: 1rem; line-height: 1.8; }
    ul { margin: 0 0 12px; padding-left: 20px; }
    a { color: var(--bs-cyan); }
    .legal__date { margin-top: 42px; color: var(--bs-muted); font-size: .88rem; }
    .legal__back {
      display: inline-block;
      margin-top: 18px;
      color: var(--bs-navy);
      font-size: .78rem;
      font-weight: 600;
      letter-spacing: .08em;
      text-decoration: none;
      text-transform: uppercase;
    }
  `
})
export class PrivacyComponent {}
