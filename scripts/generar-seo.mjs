/**
 * Genera public/sitemap.xml y public/llms.txt a partir de
 * src/app/data/properties.ts.
 *
 * Se ejecuta solo con:  npm run build
 * (o a mano con:        node scripts/generar-seo.mjs)
 *
 * Cada vez que se agreguen o quiten propiedades, al hacer el build
 * el mapa del sitio y la ficha para las IA se actualizan solos.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://bsinmobiliaria.com.mx';

/* ---------- Leer propiedades ---------- */

const source = readFileSync(join(ROOT, 'src/app/data/properties.ts'), 'utf8');
const blocks = source.split(/\n  \{\n(?=    id: \d+,)/).slice(1);

function field(block, name) {
  const match = block.match(new RegExp(`^    ${name}: (.+?),?$`, 'm'));
  if (!match) return undefined;
  const raw = match[1].trim();
  if (raw.startsWith("'")) {
    return raw.slice(1, raw.lastIndexOf("'")).replace(/\\'/g, "'");
  }
  const number = Number(raw);
  return Number.isNaN(number) ? raw : number;
}

const properties = blocks.map(block => ({
  slug: field(block, 'slug'),
  title: field(block, 'title'),
  location: field(block, 'location'),
  zone: field(block, 'zone'),
  price: field(block, 'price'),
  operation: field(block, 'operation'),
  type: field(block, 'type'),
  bedrooms: field(block, 'bedrooms') ?? 0,
  bathrooms: field(block, 'bathrooms') ?? 0,
  parking: field(block, 'parking') ?? 0,
  landSize: field(block, 'landSize') ?? 0,
  constructionSize: field(block, 'constructionSize') ?? 0,
  description: field(block, 'description') ?? ''
})).filter(p => p.slug && p.title);

if (properties.length === 0) {
  console.error('generar-seo: no se encontraron propiedades en properties.ts');
  process.exit(1);
}

/* ---------- sitemap.xml ---------- */

const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Mexico_City' });

const pages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/propiedades', priority: '0.9', changefreq: 'daily' },
  { path: '/servicios', priority: '0.7', changefreq: 'monthly' },
  { path: '/vende-con-nosotros', priority: '0.7', changefreq: 'monthly' },
  { path: '/contacto', priority: '0.7', changefreq: 'monthly' },
  { path: '/sobre-nosotros/bs-inmobiliaria', priority: '0.6', changefreq: 'monthly' },
  { path: '/descubrir', priority: '0.5', changefreq: 'monthly' },
  { path: '/descubrir/zonas-destacadas', priority: '0.6', changefreq: 'monthly' },
  { path: '/descubrir/vivir-en-puebla', priority: '0.5', changefreq: 'monthly' },
  { path: '/descubrir/guia-compradores', priority: '0.5', changefreq: 'monthly' },
  { path: '/descubrir/inversion-inmobiliaria', priority: '0.5', changefreq: 'monthly' },
  { path: '/aviso-de-privacidad', priority: '0.2', changefreq: 'yearly' },
  ...properties.map(p => ({ path: `/propiedades/${p.slug}`, priority: '0.8', changefreq: 'weekly' }))
];

const escapeXml = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map(page => [
    '  <url>',
    `    <loc>${escapeXml(page.path === '/' ? `${SITE}/` : SITE + page.path)}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    `    <changefreq>${page.changefreq}</changefreq>`,
    `    <priority>${page.priority}</priority>`,
    '  </url>'
  ].join('\n')),
  '</urlset>',
  ''
].join('\n');

writeFileSync(join(ROOT, 'public/sitemap.xml'), sitemap);

/* ---------- llms.txt ---------- */

const money = value => new Intl.NumberFormat('es-MX', {
  style: 'currency', currency: 'MXN', maximumFractionDigits: 0
}).format(value);

function summary(p) {
  const parts = [`${p.type} en ${p.operation.toLowerCase()}`, p.location];
  parts.push(p.operation === 'Renta' ? `${money(p.price)} MXN al mes` : `${money(p.price)} MXN`);
  if (p.bedrooms) parts.push(`${p.bedrooms} recámaras`);
  if (p.bathrooms) parts.push(`${p.bathrooms} baños`);
  if (p.constructionSize) parts.push(`${p.constructionSize} m² de construcción`);
  else if (p.landSize) parts.push(`${p.landSize} m² de terreno`);
  return parts.join(' · ');
}

const byOperation = op => properties.filter(p => p.operation === op);
const zones = [...new Set(properties.map(p => p.zone))].sort();

const llms = `# BS Inmobiliaria

> Inmobiliaria en Puebla, México, especializada en casas, departamentos, terrenos y locales en venta y renta en Lomas de Angelópolis, Cascatta, San Andrés Cholula, Atlixcáyotl, Cuautlancingo y la zona metropolitana de Puebla. Fundada y dirigida por Xochitl Ramírez Arias, asesora inmobiliaria certificada (estándar de competencia EC0110).

## Contacto

- Sitio web: ${SITE}
- WhatsApp y teléfono: +52 222 167 3601 (Samantha Ramírez, asesora personalizada)
- Teléfono directo de la fundadora: +52 222 105 9393 (Xochitl Ramírez Arias)
- Correo: xochitl@bsinmobiliaria.com.mx · contacto@bsinmobiliaria.com.mx
- Horario: lunes a viernes de 9:00 a 18:00, sábado de 9:00 a 16:00
- Ubicación: Puebla, Puebla, México
- Instagram: https://www.instagram.com/bs_inmobiliariapue
- TikTok: https://www.tiktok.com/@bs_inmobiliaria_

## Servicios

- Compra de propiedades: búsqueda y acompañamiento para comprar casa, departamento o terreno
- Venta y promoción de propiedades de terceros
- Asesoría documental y acompañamiento en el proceso de compraventa
- Inversión inmobiliaria
- Renta de propiedades
- Construcción y desarrollo residencial
- Comercialización de desarrollos inmobiliarios

## Páginas principales

- [Catálogo de propiedades](${SITE}/propiedades): ${properties.length} propiedades (${byOperation('Venta').length} en venta y ${byOperation('Renta').length} en renta)
- [Servicios](${SITE}/servicios)
- [Vende tu propiedad con nosotros](${SITE}/vende-con-nosotros)
- [Zonas destacadas de Puebla](${SITE}/descubrir/zonas-destacadas)
- [Guía para compradores](${SITE}/descubrir/guia-compradores)
- [Inversión inmobiliaria en Puebla](${SITE}/descubrir/inversion-inmobiliaria)
- [Sobre nosotros](${SITE}/sobre-nosotros/bs-inmobiliaria)
- [Contacto](${SITE}/contacto)

Zonas con inventario: ${zones.join(', ')}.

## Propiedades en venta

${byOperation('Venta').map(p => `- [${p.title}](${SITE}/propiedades/${p.slug}): ${summary(p)}`).join('\n')}

## Propiedades en renta

${byOperation('Renta').map(p => `- [${p.title}](${SITE}/propiedades/${p.slug}): ${summary(p)}`).join('\n')}

Inventario actualizado al ${today}. Precios en pesos mexicanos, sujetos a cambio y disponibilidad.
`;

writeFileSync(join(ROOT, 'public/llms.txt'), llms);

console.log(`generar-seo: sitemap.xml (${pages.length} páginas) y llms.txt (${properties.length} propiedades) listos.`);
