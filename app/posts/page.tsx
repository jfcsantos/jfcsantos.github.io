import { JsonLd } from '@/components/JsonLd';
import { ContactFooter, Crumbs, TopBand } from '@/components/PageChrome';
import { SideRail } from '@/components/SideRail';
import { posts } from '@/content/data';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';

const description =
  'Tech posts by João Santos: system design and front-end topics explained with diagrams and demos you can play with.';

export const metadata = pageMetadata({ title: 'Tech posts', description, path: '/posts/' });

export default function PostsPage() {
  return (
    <>
      <TopBand />
      <main>
        <header className="page-head t-blue">
          <SideRail />
          <Crumbs trail={[{ label: 'Home', url: '/' }, { label: 'Posts' }]} />
          <h1>Tech posts</h1>
          <p className="page-head__summary">
            System design and other topics, explained with diagrams you can play with.
          </p>
        </header>
        <div className="page-body page-body--list">
          <div className="rows">
            {posts.map((post) => (
              <a key={post.slug} href={`/posts/${post.slug}/`} style={{ textDecoration: 'none' }}>
                <span className="rows__when">{post.topic}</span>
                <span className="rows__name">{post.title}</span>
                <span className="rows__line">{post.summary}</span>
              </a>
            ))}
          </div>
        </div>
      </main>
      <ContactFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Posts', path: '/posts/' }
        ])}
      />
    </>
  );
}
