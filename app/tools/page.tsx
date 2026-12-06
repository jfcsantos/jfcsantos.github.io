import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { ContactFooter, Crumbs, TopBand } from '@/components/PageChrome';
import { ScreenshotSlot } from '@/components/ScreenshotSlot';
import { SideRail } from '@/components/SideRail';
import { tools, toolsDraft } from '@/content/data';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';

const description = 'Side projects João Santos built for himself and now shares as tools you can open and use.';

export const metadata = pageMetadata({ title: 'Tools', description, path: '/tools/', draft: toolsDraft });

export default function ToolsPage() {
  return (
    <>
      <TopBand />
      <main>
        <header className="page-head t-navy">
          <SideRail />
          <Crumbs trail={[{ label: 'Home', url: '/' }, { label: 'Tools' }]} />
          <h1>Tools</h1>
          <p className="page-head__summary">Side projects I built for myself and now share.</p>
        </header>
        <div className="page-body page-body--list tools">
          {tools.map((tool, index) => (
            <article key={index} className={index === 0 ? 'tool tool--featured' : 'tool'}>
              <ScreenshotSlot label="Tool" image={tool.image} phone={false} />
              <div className="tool__text">
                <strong>{index === 0 ? 'Featured' : `0${index}`}</strong>
                <h2>{tool.name}</h2>
                <p>{tool.body}</p>
                <span className="tool__stack">{tool.stack}</span>
                <div className="tool__actions">
                  <a className="more-link" href={tool.url ?? '#'}>
                    Open tool
                    <Icon name="arrow" />
                  </a>
                  <a className="tool__source" href={tool.source ?? '#'}>
                    <Icon name="github" />
                    <span>Source</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <ContactFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Tools', path: '/tools/' }
        ])}
      />
    </>
  );
}
