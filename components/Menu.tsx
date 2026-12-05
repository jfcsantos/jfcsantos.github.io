'use client';

import { useEffect, useRef, useState } from 'react';

import { menuLinks, site } from '@/content/data';

import { Icon } from './Icon';
import { SocialIcons } from './SocialLinks';

export function Menu() {
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      closeButton.current?.focus();
      document.body.style.overflow = 'hidden';
      const onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => {
        window.removeEventListener('keydown', onKey);
        document.body.style.overflow = '';
      };
    }
    if (wasOpen.current) openButton.current?.focus();
  }, [open]);

  return (
    <>
      <button
        ref={openButton}
        type="button"
        className="menu-button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(true)}
      >
        <Icon name="menu" />
      </button>

      {open ? (
        <div className="menu" id="site-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="menu__top">
            <a className="menu__name" href="/">
              {site.name}
            </a>
            <button
              ref={closeButton}
              type="button"
              className="menu-button menu-button--inline"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label="Main" className="menu__links">
            {menuLinks.map((link) => (
              <a key={link.label} href={link.url} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
          <SocialIcons className="menu__social" />
        </div>
      ) : null}
    </>
  );
}
