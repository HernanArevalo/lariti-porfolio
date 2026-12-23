'use client';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { MediaItem } from '../lib/types';
import { css } from '../lib/css';
import { embedUrl, muxId, optimize, platform } from '../lib/embed';

type OpenFn = (list: MediaItem[], i?: number) => void;
const Ctx = createContext<OpenFn>(() => {});
export const useLightbox = () => useContext(Ctx);

// open(lista, indice): abre la pieza en grande y permite pasar a las otras de la lista
export default function LightboxProvider({ children }: { children: ReactNode }) {
  const [st, setSt] = useState<{ list: MediaItem[]; i: number } | null>(null);
  const open = useCallback<OpenFn>((list, i = 0) => setSt({ list, i }), []);
  const close = useCallback(() => setSt(null), []);
  const go = useCallback((d: number) => setSt((s) => (s ? { ...s, i: (s.i + d + s.list.length) % s.list.length } : s)), []);

  useEffect(() => {
    if (!st) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    addEventListener('keydown', k);
    const ov = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ov; };
  }, [st, close, go]);

  const it = st ? st.list[st.i] : null;
  // Prioridad: archivo propio > Mux > post original (TikTok / Instagram / YouTube)
  const own = it?.src && !muxId(it.src) ? it.src : null;
  const embed = it && !own ? embedUrl(it.src) || embedUrl(it.link) : null;
  const pf = platform(it?.link);
  const rt = !it ? 1
    : embed && pf === 'YouTube' ? 16 / 9
    : embed && (pf === 'TikTok' || pf === 'Instagram') ? 9 / 16
    : it.aspect || (it.type === 'video' ? 9 / 16 : 4 / 5);
  const wide = rt > 1;
  const many = st && st.list.length > 1;

  return (
    <Ctx.Provider value={open}>
      {children}
      <div id="lb" className={st ? 'on' : ''} role="dialog" aria-modal="true" aria-label="Vista ampliada" onClick={(e) => e.target === e.currentTarget && close()}>
        {it && (
          <>
            <button className="x" aria-label="Cerrar" onClick={close}>×</button>
            {many && <button className="lp" aria-label="Anterior" onClick={() => go(-1)}>‹</button>}
            {many && <button className="ln" aria-label="Siguiente" onClick={() => go(1)}>›</button>}
            <div className="lw">
              <div key={st!.i} className={'box g' + (embed && pf === 'Instagram' ? ' ig' : '')} style={css({ '--h': it.hue, aspectRatio: rt, height: 'auto', width: `min(92vw,${(78 * rt).toFixed(2)}svh,${wide ? 1100 : Math.round(720 * rt)}px)` })}>
                {embed ? (
                  <iframe
                    className="mi"
                    src={embed}
                    title={it.caption || 'Reproductor de video'}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write"
                    allowFullScreen
                  />
                ) : own ? (
                  it.type === 'video' ? (
                    <video className="mi" src={own} poster={it.poster || undefined} controls autoPlay loop playsInline />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="mi" src={optimize(own, 1600)} alt={it.caption || ''} />
                  )
                ) : it.poster ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="mi" src={it.poster} alt={it.caption || ''} />
                ) : it.type === 'video' ? (
                  <><span className="pl" /><div className="bar"><i /></div></>
                ) : null}
                {!own && !embed && !it.poster && it.caption && <div className="cap">{it.caption}</div>}
              </div>
              <div className="lm">
                {it.caption && <span>{it.caption}</span>}
                {it.link && pf && pf !== 'Mux' && (
                  <a href={it.link} target="_blank" rel="noopener noreferrer">Ver en {pf} ↗</a>
                )}
                {many && <small>{st!.i + 1} / {st!.list.length}</small>}
              </div>
            </div>
          </>
        )}
      </div>
    </Ctx.Provider>
  );
}
