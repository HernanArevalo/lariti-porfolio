import { site, cloud, heroImages, sections, travel, youtube } from '../lib/data';
import { fillThumbs } from '../lib/thumbs';
import LightboxProvider from '../components/Lightbox';
import Effects from '../components/Effects';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Showcase from '../components/Showcase';
import Travel from '../components/Travel';
import YouTube from '../components/YouTube';
import About from '../components/About';
import Footer from '../components/Footer';

// Las miniaturas de Instagram se renuevan cada 12 h.
export const revalidate = 43200;

export default async function Page() {
  const [secs, trav, cl] = await Promise.all([fillThumbs(sections), fillThumbs(travel), fillThumbs(cloud)]);
  return (
    <LightboxProvider>
      <Effects />
      <Nav brand={site.brand} name={site.name} links={site.nav} />
      <Hero name={site.name} tagline={site.tagline} cloud={cl} pics={heroImages} />
      <Marquee words={site.marquee} />
      {secs.map((s) => <Showcase key={s.id} {...s} />)}
      <Travel {...trav} />
      <YouTube {...youtube} />
      <About about={site.about} socials={site.socials} />
      <Footer name={site.name} email={site.email} location={site.location} contact={site.contact} socials={site.socials} />
    </LightboxProvider>
  );
}
