import { Property } from './models/property.model';
import { PROPERTIES } from '../data/properties';

/** Quita acentos y pasa a minúsculas para comparar textos. */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

function tokens(query: string): string[] {
  return normalizeText(query).split(/\s+/).filter(token => token.length > 0);
}

function propertyText(property: Property): { title: string; all: string } {
  const operationWords =
    property.operation === 'Renta' ? 'renta rentar en renta' : 'venta comprar compra en venta';

  const title = normalizeText(`${property.title} ${property.zone} ${property.location}`);

  const all = normalizeText([
    property.title,
    property.zone,
    property.location,
    property.type,
    operationWords,
    property.bedrooms ? `${property.bedrooms} recamaras ${property.bedrooms} habitaciones` : '',
    property.description,
    ...(property.features ?? [])
  ].join(' '));

  return { title, all };
}

const TYPE_WORDS: Record<string, Property['type']> = {
  casa: 'Casa', casas: 'Casa', residencia: 'Casa', residencias: 'Casa',
  departamento: 'Departamento', departamentos: 'Departamento', depa: 'Departamento', depas: 'Departamento', depto: 'Departamento',
  terreno: 'Terreno', terrenos: 'Terreno', lote: 'Terreno', lotes: 'Terreno',
  local: 'Local comercial', locales: 'Local comercial', comercial: 'Local comercial',
  bodega: 'Bodega', bodegas: 'Bodega'
};

const OPERATION_WORDS: Record<string, Property['operation']> = {
  venta: 'Venta', comprar: 'Venta', compra: 'Venta',
  renta: 'Renta', rentar: 'Renta', rentas: 'Renta'
};

/** Palabras de zonas y ubicaciones (lomas, cholula, cascatta…). */
const PLACE_WORDS = new Set(
  PROPERTIES
    .flatMap(p => normalizeText(`${p.zone} ${p.location}`).split(/[^a-z0-9]+/))
    .filter(word => word.length > 3 && word !== 'puebla')
);

function isPlaceWord(word: string): boolean {
  if (PLACE_WORDS.has(word)) return true;
  if (word.length < 4) return false;
  for (const place of PLACE_WORDS) {
    if (place.startsWith(word)) return true;
  }
  return false;
}

function wordMatches(property: Property, word: string, text: { title: string; all: string }): boolean {
  const type = TYPE_WORDS[word];
  if (type) return property.type === type;
  const operation = OPERATION_WORDS[word];
  if (operation) return property.operation === operation;
  if (isPlaceWord(word)) return text.title.includes(word);
  return text.all.includes(word);
}

/**
 * Busca propiedades: deben cumplirse todas las palabras escritas.
 * "casa", "terreno", "renta"… filtran por su dato exacto; el resto
 * se busca en título, zona, descripción y amenidades.
 */
export function searchProperties(properties: Property[], query: string): Property[] {
  const words = tokens(query);
  if (words.length === 0) return [];

  return properties
    .map(property => {
      const text = propertyText(property);
      if (!words.every(word => wordMatches(property, word, text))) return null;
      const score = words.reduce((total, word) => total + (text.title.includes(word) ? 2 : 1), 0);
      return { property, score };
    })
    .filter((item): item is { property: Property; score: number } => item !== null)
    .sort((a, b) => b.score - a.score)
    .map(item => item.property);
}

/** Indica si una propiedad cumple con la búsqueda de texto. */
export function propertyMatches(property: Property, query: string): boolean {
  const words = tokens(query);
  if (words.length === 0) return true;
  const text = propertyText(property);
  return words.every(word => wordMatches(property, word, text));
}

export interface SitePage {
  title: string;
  description: string;
  url: string;
  fragment?: string;
  keywords: string;
}

export const SITE_PAGES: SitePage[] = [
  { title: 'Propiedades', description: 'Catálogo completo en venta y renta', url: '/propiedades', keywords: 'catalogo casas departamentos terrenos inventario venta renta comprar' },
  { title: 'Servicios', description: 'Asesoría, avalúos, créditos y trámites', url: '/servicios', keywords: 'asesoria avaluo credito infonavit fovissste hipotecario tramites escrituras notaria renta administracion' },
  { title: 'Vende con nosotros', description: 'Comercializamos tu propiedad', url: '/vende-con-nosotros', keywords: 'vender vende mi casa propiedad comercializar publicar' },
  { title: 'Contacto', description: 'WhatsApp, correo y horario de atención', url: '/contacto', keywords: 'contacto telefono whatsapp correo email horario ubicacion asesora llamar xochitl samantha' },
  { title: 'Sobre nosotros', description: 'Conoce a BS Inmobiliaria', url: '/sobre-nosotros/bs-inmobiliaria', keywords: 'nosotros quienes somos historia xochitl ramirez certificacion equipo' },
  { title: 'Zonas destacadas', description: 'Lomas de Angelópolis, Cholula, Atlixcáyotl y Cuautlancingo', url: '/descubrir/zonas-destacadas', keywords: 'zonas lomas angelopolis cholula atlixcayotl cuautlancingo colonias' },
  { title: 'Vivir en Puebla', description: 'Calidad de vida y entorno', url: '/descubrir/vivir-en-puebla', keywords: 'vivir puebla ciudad calidad de vida' },
  { title: 'Guía para compradores', description: 'Paso a paso para comprar con seguridad', url: '/descubrir/guia-compradores', keywords: 'guia comprar compradores pasos primera casa' },
  { title: 'Inversión inmobiliaria', description: 'Plusvalía y oportunidades en Puebla', url: '/descubrir/inversion-inmobiliaria', keywords: 'inversion invertir plusvalia rendimiento' }
];

export function searchPages(query: string): SitePage[] {
  const words = tokens(query);
  if (words.length === 0) return [];
  return SITE_PAGES.filter(page => {
    const text = normalizeText(`${page.title} ${page.description} ${page.keywords}`);
    return words.every(word => text.includes(word));
  });
}
