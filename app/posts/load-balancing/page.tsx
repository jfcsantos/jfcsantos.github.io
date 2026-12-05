import { PostShell } from '@/components/PostShell';
import { RoundRobinDemo } from '@/components/RoundRobinDemo';
import { posts } from '@/content/data';
import { pageMetadata } from '@/lib/seo';

const post = posts.find((item) => item.slug === 'load-balancing')!;

export const metadata = pageMetadata({
  title: post.title,
  description: `${post.summary} With a round-robin demo you can run.`,
  path: `/posts/${post.slug}/`,
  type: 'article',
  draft: post.draft
});

const code = `let next = 0;

function pickServer(servers) {
  const server = servers[next];
  next = (next + 1) % servers.length;
  return server;
}`;

export default function LoadBalancingPost() {
  return (
    <PostShell
      slug={post.slug}
      facts={[
        { label: 'Topic', value: post.topic },
        { label: 'Reading time', value: '[N MINUTES]' },
        { label: 'Last reviewed', value: '[MONTH YEAR]' },
        { label: 'Level', value: '[WHO IT IS FOR]' }
      ]}
      contents={[
        { id: 'why', label: 'Why balance load at all' },
        { id: 'demo', label: 'Round robin, live' },
        { id: 'code', label: 'The idea in code' },
        { id: 'fail', label: 'When a server fails' },
        { id: 'trade', label: 'Trade-offs' }
      ]}
    >
      <p className="lede">[OPENING PARAGRAPH: THE PROBLEM IN PLAIN WORDS, AND WHY IT CAME UP FOR YOU]</p>

      <h2 id="why">Why balance load at all</h2>
      <p>[TWO OR THREE PARAGRAPHS]</p>
      <div className="slot slot--plain">[DIAGRAM: CLIENTS, LOAD BALANCER, SERVERS]</div>

      <h2 id="demo">Round robin, live</h2>
      <p>Each request goes to the next server in line. Send a few and watch the work spread out.</p>
      <RoundRobinDemo />

      <h2 id="code">The idea in code</h2>
      <p>[ONE PARAGRAPH INTRODUCING THE SNIPPET]</p>
      <pre>
        <code>{code}</code>
      </pre>

      <h2 id="fail">When a server fails</h2>
      <p>[TWO PARAGRAPHS: HEALTH CHECKS, AND WHAT THE BALANCER DOES NEXT]</p>

      <h2 id="trade">Trade-offs</h2>
      <p>[WHEN ROUND ROBIN IS ENOUGH, AND WHEN IT IS NOT]</p>
      <div className="note">
        <strong>The short version</strong>
        <ul>
          <li>[TAKEAWAY ONE]</li>
          <li>[TAKEAWAY TWO]</li>
          <li>[TAKEAWAY THREE]</li>
        </ul>
      </div>
    </PostShell>
  );
}
