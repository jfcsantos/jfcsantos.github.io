import { JsonLd } from '@/components/JsonLd';
import { ContactFooter, Crumbs, TopBand } from '@/components/PageChrome';
import { SideRail } from '@/components/SideRail';
import { posts } from '@/content/data';
import { articleSchema, breadcrumbSchema } from '@/lib/seo';

/** Shared frame for a tech post: header, contents list, article body, next post. */
export function PostShell({
  slug,
  facts,
  contents,
  children
}: {
  slug: string;
  facts: { label: string; value: string }[];
  contents: { id: string; label: string }[];
  children: React.ReactNode;
}) {
  const index = posts.findIndex((post) => post.slug === slug);
  const post = posts[index];
  const next = posts.length > 1 ? posts[(index + 1) % posts.length] : null;
  const path = `/posts/${post.slug}/`;

  return (
    <>
      <TopBand />
      <main>
        <article>
          <header className="page-head t-blue">
            <SideRail />
            <Crumbs trail={[{ label: 'Home', url: '/' }, { label: 'Posts', url: '/posts/' }, { label: post.title }]} />
            <h1>{post.title}</h1>
            <p className="page-head__summary">{post.summary}</p>
            <dl className="facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <strong>{fact.label}</strong>
                  {fact.value}
                </div>
              ))}
            </dl>
          </header>
          <div className="page-body post">
            <nav className="post__toc" aria-label="In this post">
              <strong>In this post</strong>
              {contents.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="prose">{children}</div>
          </div>
        </article>
        {next ? (
          <a className="next-band t-coral" href={`/posts/${next.slug}/`}>
            <span>
              <strong>Next post</strong>
              <span className="next-band__title">{next.title}</span>
            </span>
            <span className="next-band__more">All posts</span>
          </a>
        ) : null}
      </main>
      <ContactFooter />
      <JsonLd
        data={[
          articleSchema({ title: post.title, description: post.summary, path }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Posts', path: '/posts/' },
            { name: post.title, path }
          ])
        ]}
      />
    </>
  );
}
