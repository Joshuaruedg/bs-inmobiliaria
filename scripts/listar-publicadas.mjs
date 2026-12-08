/*
  Genera la lista de propiedades con estatus "Publicada" en EasyBroker.

  Uso (PowerShell, dentro de la carpeta del proyecto):
    $env:EB_KEY = "TU_CLAVE_DE_API"
    node scripts/listar-publicadas.mjs

  Crea: ..\Subida a producccion propiedades\EasyBroker\publicadas.txt  (un ID por línea)
        ..\Subida a producccion propiedades\EasyBroker\estatus.csv     (ID, estatus, título)
*/
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const KEY = process.env.EB_KEY;
if (!KEY) { console.error('\nFalta la clave. Primero corre:  $env:EB_KEY = "TU_CLAVE_DE_API"\n'); process.exit(1); }

const API = 'https://api.easybroker.com/v1';
const OUT = path.resolve(process.cwd(), '..', 'Subida a producccion propiedades', 'EasyBroker');
const ESTATUS = ['published', 'not_published', 'reserved', 'sold', 'rented', 'suspended'];
const NOMBRE = { published: 'Publicada', not_published: 'No publicada', reserved: 'Reservada', sold: 'Vendida', rented: 'Rentada', suspended: 'Suspendida' };
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function api(ruta) {
  for (let i = 1; i <= 5; i++) {
    const r = await fetch(API + ruta, { headers: { 'X-Authorization': KEY, accept: 'application/json' } });
    if (r.status === 429 || r.status >= 500) { await sleep(1500 * i); continue; }
    if (r.status === 401) throw new Error('La clave de API no es válida (401).');
    if (!r.ok) throw new Error(`Error ${r.status} en ${ruta}`);
    return r.json();
  }
  throw new Error('EasyBroker no respondió');
}

const filas = ['ID,Estatus,Título'];
const publicadas = [];
for (const st of ESTATUS) {
  let pagina = 1, total = 0;
  while (pagina) {
    const r = await api(`/properties?page=${pagina}&limit=50&search[statuses][]=${st}`);
    for (const p of r.content || []) {
      filas.push(`${p.public_id},${NOMBRE[st]},"${String(p.title).replace(/"/g, '""')}"`);
      if (st === 'published') publicadas.push(p.public_id);
      total++;
    }
    pagina = r.pagination?.next_page ? pagina + 1 : null;
  }
  console.log(`${NOMBRE[st]}: ${total}`);
}

await writeFile(path.join(OUT, 'publicadas.txt'), publicadas.join('\n'));
await writeFile(path.join(OUT, 'estatus.csv'), '﻿' + filas.join('\n'));
console.log(`\nListo: ${publicadas.length} publicadas. Archivos en:\n${OUT}\n`);
