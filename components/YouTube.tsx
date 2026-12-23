'use client';
import type { MediaItem, YouTubeData } from '../lib/types';
import { css } from '../lib/css';
import Media, { Play } from './Media';
import { useLightbox } from './Lightbox';

export default function YouTube({ id, title, intro, channel, button, videos }: YouTubeData) {
  const open = useLightbox();
  const list: MediaItem[] = videos.map((v, i) => ({
    type: 'video',
    hue: (200 + i * 37) % 360,
    link: `https://www.youtube.com/watch?v=${v.id}`,
    caption: v.title,
    aspect: 16 / 9,
  }));
  const [first, ...rest] = list;

  return (
    <section className="s" id={id}>
      <h2>{title}</h2>
      <p className="in">{intro}</p>
      {first && (
        <div className="yf rv" role="button" tabIndex={0} onClick={() => open(list, 0)} onKeyDown={(e) => e.key === 'Enter' && open(list, 0)}>
          <div className="ym g" style={css({ '--h': first.hue })}>
            <Media item={first} />
            <Play item={first} bar={false} />
          </div>
          <div>
            {videos[0].label && <div className="b">{videos[0].label}</div>}
            <h3>{videos[0].title}</h3>
          </div>
        </div>
      )}
      <div className="yg">
        {rest.map((v, k) => (
          <article key={k} className="yc rv" tabIndex={0} onClick={() => open(list, k + 1)} onKeyDown={(e) => e.key === 'Enter' && open(list, k + 1)}>
            <div className="ym g" style={css({ '--h': v.hue })}>
              <Media item={v} />
              <Play item={v} bar={false} />
            </div>
            {videos[k + 1].label && <div className="b">{videos[k + 1].label}</div>}
            <h3>{videos[k + 1].title}</h3>
          </article>
        ))}
      </div>
      <a className="btn yb" href={channel} target="_blank" rel="noopener noreferrer">{button}</a>
    </section>
  );
}
