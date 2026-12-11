declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Envía un evento a Google Analytics (G-1YL3KV9GV8).
 * Solo funciona en el navegador y en el dominio real; en el build
 * (pre-generación) y en localhost no hace nada.
 */
export function track(event: string, params: Record<string, string | number | undefined> = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

  const clean: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') clean[key] = value;
  }

  window.gtag('event', event, clean);
}

/** Slug de la propiedad si la página actual es una ficha de propiedad. */
export function currentPropertySlug(): string | undefined {
  if (typeof location === 'undefined') return undefined;
  const match = location.pathname.match(/^\/propiedades\/([^/?#]+)/);
  return match?.[1];
}
