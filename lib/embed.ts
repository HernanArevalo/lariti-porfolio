// Helpers para links de TikTok, Instagram, YouTube y Mux.
// En los JSON alcanza con pegar el link del post en `link`: de acá sale el reproductor y la miniatura.

export type Platform = 'TikTok' | 'Instagram' | 'YouTube' | 'Mux';
export type Kind = 'vertical' | 'horizontal';

const re = {
  tiktok: /tiktok\.com\/@[^/]+\/video\/(\d+)/,
  insta: /instagram\.com\/(?:[\w.]+\/)?(p|reel|reels)\/([\w-]+)/,
  yt: /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/,
  mux: /player\.mux\.com\/([\w]+)/,
};

export function platform(url?: string): Platform | null {
  if (!url) return null;
  if (re.tiktok.test(url)) return 'TikTok';
  if (re.insta.test(url)) return 'Instagram';
  if (re.yt.test(url)) return 'YouTube';
  if (re.mux.test(url)) return 'Mux';
  return null;
}

export const muxId = (url?: string) => url?.match(re.mux)?.[1] ?? null;
export const ytId = (url?: string) => url?.match(re.yt)?.[1] ?? null;
export const instaCode = (url?: string) => url?.match(re.insta)?.[2] ?? null;

/** URL para mostrar el contenido dentro de un iframe (vista ampliada). */
export function embedUrl(url?: string): string | null {
  if (!url) return null;
  const tk = url.match(re.tiktok)?.[1];
  if (tk) return `https://www.tiktok.com/player/v1/${tk}?embed_from=oembed&music_info=1&description=1&autoplay=1&rel=0`;
  const ig = url.match(re.insta);
  if (ig) return `https://www.instagram.com/${ig[1] === 'p' ? 'p' : 'reel'}/${ig[2]}/embed/`;
  const yt = ytId(url);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`;
  if (re.mux.test(url)) return `${url}${url.includes('?') ? '&' : '?'}autoplay=true`;
  return null;
}

/** Miniatura estable que se puede armar sin pedir nada a la red (YouTube y Mux). */
export function staticThumb(url?: string): string | null {
  const yt = ytId(url);
  if (yt) return `https://i.ytimg.com/vi/${yt}/maxresdefault.jpg`;
  const mx = muxId(url);
  if (mx) return `https://image.mux.com/${mx}/thumbnail.webp?width=720`;
  return null;
}

/** Vista previa animada (GIF corto) para videos de Mux. */
export function muxAnimated(url?: string): string | null {
  const mx = muxId(url);
  return mx ? `https://image.mux.com/${mx}/animated.webp?width=360&fps=12` : null;
}

/** Pide a Cloudinary una versión liviana (formato automático y ancho máximo). Otros links quedan igual. */
export function optimize(url: string, w = 900): string {
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/') || /\/upload\/[a-z]_/.test(url)) return url;
  return url.replace('/upload/', `/upload/f_auto,q_auto,c_limit,w_${w}/`);
}

export const kind =(url?: string): Kind => (platform(url) === 'YouTube' ? 'horizontal' : 'vertical');
