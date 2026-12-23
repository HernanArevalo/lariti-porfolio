# lariti-web

Web de Lari Tissera hecha con Next.js (App Router) y TypeScript. Todo el contenido sale de los JSON de `data/`.

## Correr el proyecto

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run typecheck   # revisa los tipos
```

## Cómo cargar contenido

Hay tres formas de cargar una pieza en los JSON:

1. **Archivo propio**: poné el archivo en `public/media/` (o subilo a Cloudinary) y completá `src` (y `poster` para videos). Ej: `"src": "/media/lari-01.jpg"`. Las URLs de Cloudinary se optimizan solas (formato y tamaño).
2. **Mux**: pegá el link de `player.mux.com/...` en `src`. En la grilla se ve una vista previa animada y al ampliar se reproduce.
3. **Post de una red**: pegá el link del post en `link` (TikTok `/video/...`, Instagram `/p/...` o `/reel/...`, YouTube `watch?v=...`). Al ampliar se reproduce el post original y aparece el botón "Ver en ...".
   - YouTube e Instagram traen su miniatura solos (Instagram se renueva cada 12 h en el servidor).
   - TikTok no expone miniatura: si querés que se vea la portada, cargá un `poster`.

Si no hay nada de eso se ve el placeholder de color.

| Archivo | Qué controla |
| --- | --- |
| `data/site.json` | Nombre, navbar, textos y SEO, "Sobre mí" (destacados incluidos), redes y estadísticas, contacto |
| `data/cloud.json` | Nube de contenido del inicio (`x`, `y` en %, `w` tamaño, `ratio` alto/ancho, `type`: `photo` o `video`) |
| `data/hero-images.json` | Imágenes horizontales a pantalla completa que pasan detrás del título |
| `data/sections.json` | Secciones UGC, Marcas y Fotografía. Un item con varios `media` se muestra como carrusel |
| `data/travel.json` | Sección Viajes: categorías (filtros) e items |
| `data/youtube.json` | Sección Vlogs: los videos del canal (solo el `id` de YouTube y el título) |

Para agregar una sección nueva, sumá un objeto a `sections.json` y su `id` en `nav` de `site.json`.
Los videos se reproducen solos, sin sonido y en loop; en la vista ampliada tienen controles.
Recomendado: fotos en `.webp`/`.jpg` livianas y videos `.mp4` cortos (H.264).

Los tipos de los JSON están en `lib/types.ts` y se aplican en `lib/data.ts`. Si agregás campos nuevos a un JSON, sumalos ahí también.
