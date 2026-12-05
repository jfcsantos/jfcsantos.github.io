import { JsonLd } from '@/components/JsonLd';
import { ContactFooter, Crumbs, TopBand } from '@/components/PageChrome';
import { SideRail } from '@/components/SideRail';
import { site } from '@/content/data';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import portfolioData from '@/public/assets/portfolio.json';

type Company = (typeof portfolioData)[number];
type Role = Company['roles'][number];

const description =
  'Full work history of João Santos, Software Engineer: Automattic (Day One, Tumblr), Carlsberg Group, Bynder, Cancer Research UK, Mass1, Encore Tickets and HP, from 2013 to today.';

export const metadata = pageMetadata({ title: 'Work history', description, path: '/work/' });

const parseYear = (label: string): number => {
  const match = label.match(/(20\d{2}|19\d{2})/);
  return match ? parseInt(match[1], 10) : 0;
};

const companies = [...portfolioData]
  .map((company) => ({
    ...company,
    latestYear: company.roles.reduce((max, role) => Math.max(max, parseYear(role.date)), 0)
  }))
  .sort((a, b) => b.latestYear - a.latestYear || a.company.localeCompare(b.company));

export default function WorkPage() {
  return (
    <>
      <TopBand />
      <main>
        <header className="page-head t-navy">
          <SideRail />
          <Crumbs trail={[{ label: 'Home', url: '/' }, { label: 'Work history' }]} />
          <h1>Work history</h1>
          <p className="page-head__summary">
            Every role since 2013, from e-commerce and non-profits to social media. <a href={site.resume}>Resume (PDF)</a>
          </p>
        </header>
        <div className="page-body page-body--list">
          {companies.map((company) => (
            <section key={company.company} className="block">
              <h2>
                {company.website ? (
                  <a href={company.website.url} target="_blank" rel="noreferrer">
                    {company.company}
                  </a>
                ) : (
                  company.company
                )}
              </h2>
              <div>
                {company.roles.map((role: Role) => (
                  <div key={role.id} className="role">
                    <h3>{role.title}</h3>
                    <div className="role__when">{role.date}</div>
                    <div dangerouslySetInnerHTML={{ __html: role.introHtml }} />
                    <div className="chips">
                      {role.categories.map((category) => (
                        <span key={category}>{category}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <ContactFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Work history', path: '/work/' }
        ])}
      />
    </>
  );
}
