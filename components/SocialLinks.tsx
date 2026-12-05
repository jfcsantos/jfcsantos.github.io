import { social } from '@/content/data';

import { Icon } from './Icon';

/** Bare icons only: used in the side rail and inside the menu. */
export function SocialIcons({ className }: { className?: string }) {
  return (
    <div className={className}>
      {social.map((item) => (
        <a
          key={item.key}
          className="icon-link"
          href={item.url}
          aria-label={item.label}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noreferrer' : undefined}
        >
          <Icon name={item.key} />
        </a>
      ))}
    </div>
  );
}

/** Icon plus label: used in footers. */
export function SocialList() {
  return (
    <div className="social-list">
      {social.map((item) => (
        <a
          key={item.key}
          href={item.url}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noreferrer' : undefined}
        >
          <Icon name={item.key} />
          <span>{item.label}</span>
        </a>
      ))}
    </div>
  );
}
