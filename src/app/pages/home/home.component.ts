
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  ElementRef,
  PLATFORM_ID,
  inject,
  ChangeDetectionStrategy
} from '@angular/core';

import { CurrencyPipe, isPlatformBrowser } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Property } from '../../core/models/property.model';
import { PROPERTIES } from '../../data/properties';
import { track } from '../../core/analytics';


/* =========================================================
   INTERFACES
========================================================= */

interface FeaturedPropertyView {
  property: Property;
  image: string;
  }

interface Testimonial {
  quote: string;
  label: string;
  detail: string;
  image: string;
}


/* =========================================================
   COMPONENTE HOME
========================================================= */

@Component({
    selector: 'app-home',
    imports: [
    FormsModule,
    RouterLink,
    CurrencyPipe
],
    templateUrl: './home.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './home.component.scss'
})
export class HomeComponent implements AfterViewInit, OnDestroy {

  /* =======================================================
     HERO - 3 VIDEOS, 5 SEGUNDOS CADA UNO
     No altera los filtros ni el carrusel de propiedades.
  ======================================================= */

  @ViewChild('videoPuebla')
  private videoPuebla?: ElementRef<HTMLVideoElement>;

  @ViewChild('videoModerno')
  private videoModerno?: ElementRef<HTMLVideoElement>;

  @ViewChild('videoTercero')
  private videoTercero?: ElementRef<HTMLVideoElement>;

  activeHeroScene = 0;

  private heroInterval?: ReturnType<typeof setInterval>;
  private heroPauseTimeout?: ReturnType<typeof setTimeout>;
  private readonly heroPreloadTimers: ReturnType<typeof setTimeout>[] = [];

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  ngAfterViewInit(): void {
    // Los videos y temporizadores solo corren en el navegador
    // (no durante el prerenderizado de las páginas).
    if (!this.isBrowser) return;

    this.playHeroVideo(0);

    // Precarga las fotos de Propiedades destacadas para que, al usar
    // las flechas, cada foto aparezca al instante (sin pantalla en blanco).
    this.heroPreloadTimers.push(
      setTimeout(() => {
        this.featuredProperties.forEach(item => {
          const image = new Image();
          image.decoding = 'async';
          image.src = item.image;
        });
      }, 1200)
    );

    // Los videos se descargan UNO POR UNO: el 2 cuando el 1 ya terminó
    // de descargarse, y el 3 cuando terminó el 2. Así el video que se
    // está viendo nunca se traba por compartir la conexión.
    this.queueHeroPreload(
      this.videoPuebla?.nativeElement,
      this.videoModerno?.nativeElement,
      7000
    );

    this.queueHeroPreload(
      this.videoModerno?.nativeElement,
      this.videoTercero?.nativeElement,
      16000
    );

    this.heroInterval = setInterval(() => {
      const previousScene = this.activeHeroScene;
      const nextScene = (previousScene + 1) % 3;

      // Iniciar el video entrante antes del fundido.
      this.playHeroVideo(nextScene);
      this.activeHeroScene = nextScene;

      if (this.heroPauseTimeout !== undefined) {
        clearTimeout(this.heroPauseTimeout);
      }

      // Mantener el video saliente durante los 1.2 s de transición.
      this.heroPauseTimeout = setTimeout(() => {
        this.getHeroVideo(previousScene)?.pause();
      }, 1200);
    }, 10000);
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;

    if (this.heroInterval !== undefined) {
      clearInterval(this.heroInterval);
    }

    if (this.heroPauseTimeout !== undefined) {
      clearTimeout(this.heroPauseTimeout);
    }

    this.heroPreloadTimers.forEach(timer => clearTimeout(timer));

    this.videoPuebla?.nativeElement.pause();
    this.videoModerno?.nativeElement.pause();
    this.videoTercero?.nativeElement.pause();
  }

  private getHeroVideo(index: number): HTMLVideoElement | undefined {
    if (index === 0) {
      return this.videoPuebla?.nativeElement;
    }

    if (index === 1) {
      return this.videoModerno?.nativeElement;
    }

    return this.videoTercero?.nativeElement;
  }

  /**
   * Empieza a descargar `next` cuando `current` ya se descargó completo,
   * o después de `maxWaitMs` como respaldo.
   */
  private queueHeroPreload(
    current: HTMLVideoElement | undefined,
    next: HTMLVideoElement | undefined,
    maxWaitMs: number
  ): void {
    if (!current || !next) return;

    const fullyLoaded = (): boolean =>
      current.buffered.length > 0 &&
      current.duration > 0 &&
      current.buffered.end(current.buffered.length - 1) >= current.duration - 0.5;

    const start = (): void => {
      current.removeEventListener('progress', onProgress);
      clearTimeout(fallback);
      this.preloadHeroVideo(next);
    };

    const onProgress = (): void => {
      if (fullyLoaded()) start();
    };

    const fallback = setTimeout(start, maxWaitMs);
    this.heroPreloadTimers.push(fallback);
    current.addEventListener('progress', onProgress);

    // Si ya estaba descargado (por ejemplo, desde la caché), sigue de inmediato.
    onProgress();
  }

  private preloadHeroVideo(video?: HTMLVideoElement): void {
    if (!video || video.preload === 'auto') return;

    video.preload = 'auto';
    video.load();
  }

  private playHeroVideo(index: number): void {
    const video = this.getHeroVideo(index);

    if (!video) return;

    video.muted = true;
    video.currentTime = 0;
    video.playbackRate = index === 0 ? 1.20 : 1;

    void video.play().catch(error => {
      // Al salir del inicio antes de que arranque el video, el navegador
      // cancela la reproducción (AbortError). Eso es normal y no se reporta.
      if (error?.name !== 'AbortError') {
        console.error(`Error al reproducir video ${index + 1}:`, error);
      }
    });
  }


  /* =======================================================
     BUSCADOR
  ======================================================= */

  operation = 'Venta';

  zone = '';

  propertyType = '';

  budget = '';

  readonly searchZones: string[] = [
    ...new Set(PROPERTIES.map(p => p.zone ?? p.location ?? 'Puebla'))
  ].sort();

  readonly searchTypes: string[] = [
    ...new Set(PROPERTIES.map(p => String(p.type ?? '')).filter(Boolean))
  ].sort();

  private searchParamsCache: Record<string, string | null> = {};
  private searchParamsKey = '';

  trackHomeSearch(): void {
    track('busqueda_portada', {
      operacion: this.operation,
      zona: this.zone || 'todas',
      tipo: this.propertyType || 'todos',
      presupuesto: this.budget || 'cualquiera'
    });
  }

  /** Filtros que el botón Buscar envía al catálogo. */
  get searchParams(): Record<string, string | null> {
    const params = {
      operacion: this.operation === 'Renta' ? 'renta' : 'venta',
      zona: this.zone || null,
      tipo: this.propertyType || null,
      presupuesto: this.budget || null
    };
    const key = JSON.stringify(params);
    if (key !== this.searchParamsKey) {
      this.searchParamsKey = key;
      this.searchParamsCache = params;
    }
    return this.searchParamsCache;
  }


  /* =======================================================
     PROPIEDADES DESTACADAS
  ======================================================= */

  featuredIndex = 0;

  /*
   * Toma únicamente las primeras 3 propiedades
   * que tengan:
   *
   * featured: true
   *
   * en:
   *
   * src/app/data/properties.ts
   *
   * Las fotografías son independientes
   * del carrusel principal.
   *
   * Deben existir:
   *
   * public/images/destacadas/destacada-1.jpg
   * public/images/destacadas/destacada-2.jpg
   * public/images/destacadas/destacada-3.jpg
   */

  readonly featuredProperties:
    FeaturedPropertyView[] =
      PROPERTIES
        .filter(
          property =>
            property.featured
        )
        .sort(
          (a, b) =>
            (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
        )
        .map(
               property => ({

            property,

            image: property.featuredImage ?? property.image
          })
        );


  /* =======================================================
     PROPIEDAD CENTRAL
  ======================================================= */

  get featuredCurrent():
    FeaturedPropertyView {

    return this.featuredProperties[
      this.featuredIndex
    ];

  }


  /* =======================================================
     PROPIEDAD ANTERIOR
  ======================================================= */

  get featuredPrevious():
    FeaturedPropertyView {

    const index =
      (
        this.featuredIndex -
        1 +
        this.featuredProperties.length
      ) %
      this.featuredProperties.length;

    return this.featuredProperties[
      index
    ];

  }


  /* =======================================================
     PROPIEDAD SIGUIENTE
  ======================================================= */

  get featuredNext():
    FeaturedPropertyView {

    const index =
      (
        this.featuredIndex +
        1
      ) %
      this.featuredProperties.length;

    return this.featuredProperties[
      index
    ];

  }


  /* =======================================================
     DESTINOS
  ======================================================= */

  readonly destinations = [

    {
      anchor: 'lomas-de-angelopolis',

      name:
        'Lomas de Angelópolis',

      description:
        'Residencias, preventas y estilo de vida premium',

      image:
        'images/luxury/destino-lomas-clean.jpg'
    },

    {
      anchor: 'cholula',

      name:
        'Cholula',

      description:
        'Historia, conectividad y una ubicación estratégica',

      image:
        'images/luxury/destino-cholula-clean.jpg'
    },

    {
      anchor: 'cuautlancingo',

      name:
        'Cuautlancingo',

      description:
        'Nuevas opciones residenciales con excelente valor',

      image:
        'images/luxury/destino-cuautlancingo-clean.jpg'
    }

  ];


  /* =======================================================
     TESTIMONIOS
  ======================================================= */

  readonly testimonials: Testimonial[] = [

    {
      quote:
        'Nos sentimos acompañados durante todo el proceso. La atención fue cercana, clara y hoy estamos disfrutando una nueva etapa en nuestro hogar.',

      label:
        'Un nuevo hogar, una nueva etapa',

      detail:
        'Entrega de propiedad · Cuautlancingo',

      image:
        'images/testimonios/testimonio-1.jpg'
    },

    {
      quote:
        'Me sentí acompañada durante todo el proceso. Siempre tuve claridad, atención y apoyo para tomar cada decisión con tranquilidad. Estoy muy feliz de comenzar esta nueva etapa en mi hogar',

      label:
        'UNA NUEVA ETAPA COMIENZA AQUÍ',

      detail:
        'Entrega de propiedad · Puebla',

      image:
        'images/testimonios/testimonio-2.jpg'
    },

    {
      quote:
        'Más que encontrar una propiedad, encontramos un espacio para comenzar una nueva historia. Gracias por acompañarnos en cada paso.',

      label:
        'El comienzo de una nueva historia',

      detail:
        'Entrega de propiedad · Puebla',

      image:
        'images/testimonios/testimonio-3.jpg'
    }

  ];


  /* =======================================================
     CARRUSEL PROPIEDADES DESTACADAS
  ======================================================= */

  nextFeatured(): void {

    if (
      this.featuredProperties.length <= 1
    ) {

      return;

    }

    this.featuredIndex =
      (
        this.featuredIndex +
        1
      ) %
      this.featuredProperties.length;

  }


  previousFeatured(): void {

    if (
      this.featuredProperties.length <= 1
    ) {

      return;

    }

    this.featuredIndex =
      (
        this.featuredIndex -
        1 +
        this.featuredProperties.length
      ) %
      this.featuredProperties.length;

  }

}
