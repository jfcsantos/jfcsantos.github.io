'use client';

import { useEffect, useRef } from 'react';

/**
 * Makes each child .room pin as you scroll so the next one slides over it.
 * A room taller than the screen pins with its bottom edge at the bottom of the
 * screen, so none of its content is ever hidden. Without JavaScript, on small
 * screens, or with reduced motion, the rooms simply scroll normally.
 */
export function RoomStack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const rooms = Array.from(root.querySelectorAll<HTMLElement>(':scope > .room'));
    const wide = window.matchMedia('(min-width: 900px)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const on = wide.matches && !calm.matches;
      root.classList.toggle('rooms--stacking', on);
      rooms.forEach((room) => {
        room.style.top = on ? `${Math.min(0, window.innerHeight - room.offsetHeight)}px` : '';
      });
    };

    update();
    const observer = new ResizeObserver(update);
    rooms.forEach((room) => observer.observe(room));
    window.addEventListener('resize', update);
    wide.addEventListener('change', update);
    calm.addEventListener('change', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      wide.removeEventListener('change', update);
      calm.removeEventListener('change', update);
    };
  }, []);

  return (
    <div className="rooms" ref={ref}>
      {children}
    </div>
  );
}
