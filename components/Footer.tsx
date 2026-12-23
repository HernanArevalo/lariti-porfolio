import type { Site } from '../lib/types';

interface Props { name: string; email: string; location: string; contact: Site['contact']; socials: Site['socials'] }

export default function Footer({ name, email, location, contact, socials }: Props) {
  return (
    <footer id="contacto">
      <h2>{contact.title}</h2>
      <p>{contact.text}</p>
      <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent('Propuesta de colaboración')}`}>{contact.button}</a>
      <a className="ml" href={`mailto:${email}`}>{email}</a>
      <div className="fs">
        {socials.map((s) => (
          <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name} <span>{s.handle}</span></a>
        ))}
      </div>
      <small>© {new Date().getFullYear()} {name} · {location}</small>
    </footer>
  );
}
