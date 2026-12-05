import { notFound } from 'next/navigation';

import { JsonLd } from '@/components/JsonLd';
import { ContactFooter, Crumbs, TopBand } from '@/components/PageChrome';
import { ScreenshotSlot } from '@/components/ScreenshotSlot';
import { SideRail } from '@/components/SideRail';
import { projects } from '@/content/data';
import { articleSchema, breadcrumbSchema, pageMetadata } from '@/lib/seo';

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Props) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name} case study`,
    description: `${project.summary} ${project.role} at ${project.company}, ${project.when}. Stack: ${project.stack}.`,
    path: `/case-studies/${project.slug}/`,
    type: 'article',
    draft: project.draft
  });
}

export default function CaseStudyPage({ params }: Props) {
  const index = projects.findIndex((item) => item.slug === params.slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const path = `/case-studies/${project.slug}/`;

  return (
    <>
      <TopBand />
      <main>
        <article>
          <header className={`page-head page-head--shot t-${project.theme}`}>
            <SideRail />
            <Crumbs
              trail={[{ label: 'Home', url: '/' }, { label: 'Case studies', url: '/case-studies/' }, { label: project.name }]}
            />
            <h1>{project.name}</h1>
            <p className="page-head__summary">{project.summary}</p>
            <dl className="facts">
              <div>
                <strong>Role</strong>
                {project.role}
              </div>
              <div>
                <strong>Company</strong>
                {project.company}
              </div>
              <div>
                <strong>When</strong>
                {project.when}
              </div>
              <div>
                <strong>Team</strong>
                {project.team}
              </div>
              <div>
                <strong>Stack</strong>
                {project.stack}
              </div>
            </dl>
          </header>

          <div className="page-body">
            <div className="page-shot">
              <ScreenshotSlot label={`${project.name} hero`} image={project.image} phone={false} wide />
            </div>
            <section className="block">
              <h2>The problem</h2>
              <div>{project.problem}</div>
            </section>
            <section className="block">
              <h2>Constraints</h2>
              <div>{project.constraints}</div>
            </section>
            <section className="block">
              <h2>What I did</h2>
              <div>
                <ul>
                  {project.did.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
            <section className="block">
              <h2>Try it</h2>
              <div>
                <div className="slot">[INTERACTIVE DEMO: A SMALL WORKING PIECE OF THE PRODUCT]</div>
              </div>
            </section>
            <section className="block">
              <h2>Hardest problem</h2>
              <div>{project.hardest}</div>
            </section>
            <section className="block">
              <h2>Outcome</h2>
              <div className="metrics">
                {project.outcome.map((item, itemIndex) => (
                  <div key={itemIndex}>
                    <strong>{item.metric}</strong>
                    {item.label}
                  </div>
                ))}
              </div>
            </section>
            <section className="block">
              <h2>What I&apos;d do differently</h2>
              <div>{project.differently}</div>
            </section>
          </div>
        </article>

        <a className={`next-band t-${next.theme}`} href={`/case-studies/${next.slug}/`}>
          <span>
            <strong>Next case study</strong>
            <span className="next-band__title">{next.name}</span>
          </span>
          <span className="next-band__more">{next.summary}</span>
        </a>
      </main>
      <ContactFooter />
      <JsonLd
        data={[
          articleSchema({ title: `${project.name} case study`, description: project.summary, path }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Case studies', path: '/case-studies/' },
            { name: project.name, path }
          ])
        ]}
      />
    </>
  );
}
