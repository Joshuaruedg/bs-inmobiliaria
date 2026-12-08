export interface PropertyStory {
  eyebrow: string;
  title: string;
  paragraphs: string[];
}

export interface PropertyLevel {
  number: string;
  title: string;
  items: string[];
  /** Tarjeta resaltada (amenidades o detalles destacados). */
  amenities?: boolean;
}

export interface PropertyDistribution {
  eyebrow: string;
  title: string;
  levels: PropertyLevel[];
}

export interface Property {
  id: number;
  slug: string;
  title: string;
  location: string;
  zone: string;
  price: number;
  /** Texto sobre el precio; por defecto "Precio". */
  priceLabel?: string;
  operation: 'Venta' | 'Renta';
  type: 'Casa' | 'Departamento' | 'Terreno' | 'Local comercial' | 'Bodega';
  bedrooms: number;
  bathrooms: number;
  parking: number;
  landSize: number;
  constructionSize: number;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
  featured: boolean;
  /** Foto para el carrusel de Propiedades destacadas (si no, usa image). */
  featuredImage?: string;
  /** Posición en el carrusel de destacadas (1 = primera). */
  featuredOrder?: number;
  /** Descripción larga opcional. */
  story?: PropertyStory;
  /** Distribución por niveles opcional. */
  distribution?: PropertyDistribution;
}
