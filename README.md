# BS Inmobiliaria Premium v3

Sitio de BS Inmobiliaria hecho en Angular y publicado en Vercel.

## Ejecutar localmente

```powershell
npm install
npm start
```

Abre `http://localhost:4200`.

## Actualizar a Angular 22 (solo la primera vez)

Esta versión viene lista para actualizarse de Angular 18 a Angular 22.
En la terminal de VS Code, dentro de la carpeta del proyecto:

```powershell
powershell -ExecutionPolicy Bypass -File .\actualizar-angular-22.ps1
```

El script revisa Node.js, sube Angular versión por versión (19, 20, 21, 22),
pasa las plantillas a la sintaxis nueva y compila. Si algo falla, se detiene
y muestra el error.

## Agregar o editar propiedades

Todo el contenido de las propiedades está en:

`src/app/data/properties.ts`

Para agregar una propiedad, copia un bloque completo `{ ... }` y cambia los datos.
La página de detalle se arma sola con esa información; ya no hay que tocar HTML.

Campos opcionales:

- `priceLabel`: texto sobre el precio (por ejemplo `'Precio desde'`).
- `story`: descripción larga con título y párrafos.
- `distribution`: distribución por niveles (planta baja, primer nivel, amenidades…).

Si una propiedad no tiene `story`, la página muestra `description` y `features`.

## Fotografías y videos

- Fotos de propiedades: `public/images/propiedades/<nombre-de-la-propiedad>/`
  y en `properties.ts` usa rutas como `images/propiedades/casa-nueva/principal.jpg`.
- Tamaño recomendado: máximo 2400 px de ancho y menos de 400 KB por foto.
- Videos de fondo: 1080p, 30 fps, sin audio y de preferencia menos de 6 MB.

## Publicar cambios

```powershell
git add .
git commit -m "Descripción del cambio"
git push
```

Vercel publicará el cambio automáticamente.
