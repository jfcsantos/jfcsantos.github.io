import { ContactFooter, Crumbs, TopBand } from '@/components/PageChrome';
import { SideRail } from '@/components/SideRail';
import { site } from '@/content/data';
import { pageMetadata } from '@/lib/seo';

const description = `Get in touch with João Santos, Software Engineer. Email ${site.email}, or find him on LinkedIn and GitHub.`;

export const metadata = pageMetadata({ title: 'Contact', description, path: '/contact/' });

export default function ContactPage() {
  return (
    <>
      <TopBand />
      <main>
        <header className="page-head t-navy">
          <SideRail />
          <Crumbs trail={[{ label: 'Home', url: '/' }, { label: 'Contact' }]} />
          <h1>Say hello.</h1>
          <p className="page-head__summary">
            If you need a steady hand to launch something new, modernise a legacy product or scale a team, send me a
            note. Tell me what you are working on and I will help chart the path forward.
          </p>
        </header>
      </main>
      <ContactFooter />
    </>
  );
}
