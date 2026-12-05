import { SocialIcons } from './SocialLinks';

/** The quiet column of contact icons on the left edge of a page's first screen. */
export function SideRail({ full = false }: { full?: boolean }) {
  return (
    <div className={full ? 'rail rail--full' : 'rail'}>
      <SocialIcons className="rail__icons" />
      <span className="rail__line" aria-hidden="true" />
      {full ? <span className="rail__year">© {new Date().getFullYear()}</span> : null}
    </div>
  );
}
