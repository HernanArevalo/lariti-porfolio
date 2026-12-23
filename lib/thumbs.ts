// Busca en el servidor la miniatura de los posts de Instagram que no tienen `poster` cargado.
// Si Instagram no responde, la pieza queda con el placeholder de color (no rompe nada).
import { instaCode } from './embed';

const cache = new Map<string, Promise<string | null>>();

async function instaThumb(code: string): Promise<string | null> {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 6000);
    const res = await fetch(`https://www.instagram.com/p/${code}/embed/captioned/`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; lariti-web)' },
      signal: ctrl.signal,
      next: { revalidate: 43200 },
    });
    clearTimeout(t);
    if (!res.ok) return null;
    const html = await res.text();
    const m = html.match(/class="EmbeddedMediaImage"[^>]*?src="([^"]+)"/);
    return m ? m[1].replace(/&amp;/g, '&') : null;
  } catch {
    return null;
  }
}

function thumbFor(link?: string) {
  const code = instaCode(link);
  if (!code) return Promise.resolve(null);
  if (!cache.has(code)) cache.set(code, instaThumb(code));
  return cache.get(code)!;
}

type WithLink = { link?: string; poster?: string; src?: string };

/** Completa `poster` en todos los objetos (a cualquier profundidad) que tengan link de Instagram. */
export async function fillThumbs<T>(data: T): Promise<T> {
  const jobs: Promise<void>[] = [];
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') {
      const o: Record<string, unknown> = {};
      for (const [k, x] of Object.entries(v)) o[k] = walk(x);
      const w = o as WithLink;
      if (w.link && !w.poster && !w.src) {
        jobs.push(thumbFor(w.link).then((p) => { if (p) w.poster = p; }));
      }
      return o;
    }
    return v;
  };
  const out = walk(data) as T;
  await Promise.all(jobs);
  return out;
}
