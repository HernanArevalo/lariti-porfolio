'use client';
import { useState } from 'react';
import type { MediaItem } from '../lib/types';
import { muxAnimated, muxId, optimize, platform, staticThumb } from '../lib/embed';

// Foto o video real si hay "src"; si es Mux o hay link, su miniatura; si no, queda el placeholder de color.
export default function Media({ item }: { item: MediaItem }) {
  const [broken, setBroken] = useState(false);
  const alt = item.caption || '';

  if (item.src && !muxId(item.src)) {
    return item.type === 'video' ? (
      <video className="mi" src={item.src} poster={item.poster || undefined} autoPlay muted loop playsInline preload="metadata" />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="mi" src={optimize(item.src)} alt={alt} loading="lazy" />
    );
  }

  // Mux: vista previa animada; si falla, el poster.
  const anim = muxAnimated(item.src);
  const still = item.poster || staticThumb(item.src) || staticThumb(item.link);
  const img = anim && !broken ? anim : still && optimize(still);
  if (img) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="mi" src={img} alt={alt} loading="lazy" onError={() => setBroken(true)} />;
  }
  return null;
}

/** Ícono de play para videos y etiqueta de la red de donde sale la pieza. */
export function Play({ item, bar = true }: { item: MediaItem; bar?: boolean }) {
  const pf = platform(item.link);
  const hasVisual = !!(item.src || item.poster || staticThumb(item.link));
  const showPlay = item.type === 'video' && (!item.src || muxId(item.src) || item.link);
  return (
    <>
      {showPlay && <span className="pl" />}
      {bar && item.type === 'video' && !hasVisual && <div className="bar"><i /></div>}
      {pf && pf !== 'Mux' && <span className="pf">{pf}</span>}
    </>
  );
}
