/*
  Descarga TODAS las propiedades de EasyBroker (fotos + ficha) a una carpeta local.

  Uso (PowerShell, dentro de la carpeta del proyecto):
    $env:EB_KEY = "TU_CLAVE_DE_API"
    node scripts/descargar-easybroker.mjs

  Resultado:
    ..\Subida a producccion propiedades\EasyBroker\
      resumen.csv                       (una fila por propiedad)
      <ID> - <título>\
        ficha.txt                       (datos legibles)
        datos.json                      (datos completos de EasyBroker)
        01.jpg, 02.jpg, ...             (fotos en el orden de EasyBroker)

  Se puede volver a correr: lo que ya se descargó no se baja otra vez.
  La clave solo vive en tu terminal; no se guarda en ningún archivo.
*/
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const KEY = process.env.EB_KEY;
if (!KEY) {
  console.error('\nFalta la clave. Primero corre:  $env:EB_KEY = "TU_CLAVE_DE_API"\n');
  process.exit(1);
}

const API = 'https://api.easybroker.com/v1';
const OUT = path.resolve(process.cwd(), '..', 'Subida a producccion propiedades', 'EasyBroker');
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function api(ruta) {
  for (let intento = 1; intento <= 5; intento++) {
    const r = await fetch(API + ruta, { headers: { 'X-Authorization': KEY, accept: 'application/json' } });
    if (r.status === 429 || r.status >= 500) { await sleep(1500 * intento); continue; }
    if (r.status === 401) throw new Error('La clave de API no es válida (401). Revisa que la copiaste completa.');
    if (!r.ok) throw new Error(`Error ${r.status} en ${ruta}`);
    return r.json();
  }
  throw new Error(`EasyBroker no respondió en ${ruta}`);
}

const existe = p => access(p).then(() => true, () => false);
const limpiar = t => (t || 'sin-titulo').replace(/[<>:"/\\|?*\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 70);
const csv = v => `"${String(v ?? '').replace(/"/g, '""')}"`;

async function bajarFoto(url, destino) {
  if (await existe(destino)) return;
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(String(r.status));
      await writeFile(destino, Buffer.from(await r.arrayBuffer()));
      return;
    } catch (e) {
      if (intento === 3) console.warn(`   ! No se pudo bajar ${url} (${e.message})`);
      await sleep(1000 * intento);
    }
  }
}

function ficha(p) {
  const op = (p.operations || []).map(o => `${o.type === 'rental' ? 'Renta' : 'Venta'}: ${o.formatted_amount || o.amount} ${o.currency || ''}`).join(' | ');
  const loc = p.location ? [p.location.name, p.location.street].filter(Boolean).join(' · ') : '';
  return [
    `Título: ${p.title}`,
    `ID EasyBroker: ${p.public_id}`,
    `Tipo: ${p.property_type || ''}`,
    `Operación y precio: ${op}`,
    `Ubicación: ${loc}`,
    `Recámaras: ${p.bedrooms ?? ''}`,
    `Baños: ${p.bathrooms ?? ''}${p.half_bathrooms ? ` + ${p.half_bathrooms} medio(s)` : ''}`,
    `Estacionamientos: ${p.parking_spaces ?? ''}`,
    `Terreno (m²): ${p.lot_size ?? ''}`,
    `Construcción (m²): ${p.construction_size ?? ''}`,
    `Enlace público: ${p.public_url || ''}`,
    '',
    'Características:',
    ...(p.features || []).map(f => `- ${f.name}`),
    '',
    'Descripción:',
    p.description || ''
  ].join('\n');
}

await mkdir(OUT, { recursive: true });
console.log(`\nDescargando a: ${OUT}\n`);

// 1) Lista de todas las propiedades (paginada)
const lista = [];
let pagina = 1;
while (pagina) {
  const r = await api(`/properties?page=${pagina}&limit=50`);
  lista.push(...(r.content || []));
  pagina = r.pagination?.next_page ? pagina + 1 : null;
}
console.log(`Propiedades encontradas: ${lista.length}\n`);

// 2) Detalle + fotos de cada una
const filas = [['ID', 'Título', 'Tipo', 'Operación', 'Precio', 'Ubicación', 'Recámaras', 'Baños', 'Medios baños', 'Estac.', 'Terreno m2', 'Construcción m2', 'Fotos', 'Carpeta'].map(csv).join(',')];
let n = 0;
for (const item of lista) {
  n++;
  const p = await api(`/properties/${item.public_id}`);
  const carpeta = path.join(OUT, `${p.public_id} - ${limpiar(p.title)}`);
  await mkdir(carpeta, { recursive: true });
  await writeFile(path.join(carpeta, 'datos.json'), JSON.stringify(p, null, 2));
  await writeFile(path.join(carpeta, 'ficha.txt'), ficha(p));

  const fotos = p.property_images || [];
  for (let i = 0; i < fotos.length; i += 4) {
    await Promise.all(fotos.slice(i, i + 4).map((f, k) => {
      const ext = (f.url.split('?')[0].match(/\.(jpe?g|png|webp)$/i)?.[1] || 'jpg').toLowerCase();
      return bajarFoto(f.url, path.join(carpeta, `${String(i + k + 1).padStart(2, '0')}.${ext}`));
    }));
  }

  const op = p.operations?.[0] || {};
  filas.push([p.public_id, p.title, p.property_type, op.type === 'rental' ? 'Renta' : 'Venta', op.amount, p.location?.name,
    p.bedrooms, p.bathrooms, p.half_bathrooms, p.parking_spaces, p.lot_size, p.construction_size, fotos.length,
    path.basename(carpeta)].map(csv).join(','));
  console.log(`[${n}/${lista.length}] ${p.title}  (${fotos.length} fotos)`);
}

await writeFile(path.join(OUT, 'resumen.csv'), '﻿' + filas.join('\n'));
console.log(`\nListo. ${lista.length} propiedades en:\n${OUT}\n`);
