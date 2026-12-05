import { JsonLd } from '@/components/JsonLd';
import { ContactFooter, Crumbs, TopBand } from '@/components/PageChrome';
import { SideRail } from '@/components/SideRail';
import { projects } from '@/content/data';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';

const description =
  'Case studies from João Santos: Day One Journal and Tumblr at Automattic, and the Carlsberg Group CRM. What the problem was, what I built, and what I would do differently.';

export const metadata = pageMetadata({ title: 'Case studies', description, path: '/case-studies/' });

export default function CaseStudiesPage() {
  return (
    <>
      <TopBand />
      <main>
        <header className="page-head t-navy">
          <SideRail />
          <Crumbs trail={[{ label: 'Home', url: '/' }, { label: 'Case studies' }]} />
          <h1>Case studies</h1>
          <p className="page-head__summary">How the work in my previous roles got done.</p>
        </header>
        <div className="page-body page-body--list">
          <div className="rows">
            {projects.map((project) => (
              <a key={project.slug} href={`/case-studies/${project.slug}/`} style={{ textDecoration: 'none' }}>
                <span className="rows__when">{project.when}</span>
                <span className="rows__name">{project.name}</span>
                <span className="rows__line">{project.summary}</span>
              </a>
            ))}
          </div>
        </div>
      </main>
      <ContactFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Case studies', path: '/case-studies/' }
        ])}
      />
    </>
  );
}
