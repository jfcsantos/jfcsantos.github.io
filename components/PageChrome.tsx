import { site } from '@/content/data';

import { Menu } from './Menu';
import { SocialList } from './SocialLinks';

/** The sea-coloured strip with the name at the top of every inner page. */
export function TopBand() {
  return (
    <div className="band">
      <a className="site-name" href="/">
        {site.name}
      </a>
      <Menu />
    </div>
  );
}

export function ContactFooter() {
  return (
    <footer className="footer">
      <a className="email-pill" href={`mailto:${site.email}`}>
        {site.email}
      </a>
      <SocialList />
    </footer>
  );
}

export function Crumbs({ trail }: { trail: { label: string; url?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {trail.map((item, index) => (
        <span key={item.label}>
          {index > 0 ? ' / ' : null}
          {item.url ? <a href={item.url}>{item.label}</a> : item.label}
        </span>
      ))}
    </nav>
  );
}
