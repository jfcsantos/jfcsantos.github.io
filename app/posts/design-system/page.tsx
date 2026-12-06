import { Icon } from '@/components/Icon';
import { PostShell } from '@/components/PostShell';
import { ScreenshotSlot } from '@/components/ScreenshotSlot';
import { SocialIcons } from '@/components/SocialLinks';
import { posts } from '@/content/data';
import { pageMetadata } from '@/lib/seo';

const post = posts.find((item) => item.slug === 'design-system')!;

export const metadata = pageMetadata({
  title: post.title,
  description: `${post.summary} Five colours, one typeface, rounded rooms that stack as you scroll.`,
  path: `/posts/${post.slug}/`,
  type: 'article',
  draft: post.draft
});

const colours = [
  { name: 'Sea', token: '--sea', hex: '#BFE8DC', use: 'Page ground, first and last room', ink: '#0B2B3A' },
  { name: 'Navy', token: '--navy', hex: '#0B2B3A', use: 'All text, dark rooms, borders', ink: '#FFFFFF' },
  { name: 'Coral', token: '--coral', hex: '#FF7F6B', use: 'One accent: the email pill, link underlines', ink: '#0B2B3A' },
  { name: 'Blue', token: '--blue', hex: '#2456D6', use: 'Third room, post headers', ink: '#FFFFFF' },
  { name: 'Paper', token: '--paper', hex: '#FFFFFF', use: 'Reading surfaces', ink: '#0B2B3A' },
  { name: 'Mist', token: '--mist', hex: '#EEF4F3', use: 'Cards and placeholders on paper', ink: '#0B2B3A' }
];

const pairs = [
  { pair: 'Navy on Sea', ratio: '11.1 : 1' },
  { pair: 'Navy on Paper', ratio: '14.8 : 1' },
  { pair: 'Navy on Coral', ratio: '6.0 : 1' },
  { pair: 'Paper on Navy', ratio: '14.8 : 1' },
  { pair: 'Paper on Blue', ratio: '6.2 : 1' },
  { pair: 'Sea on Navy', ratio: '11.1 : 1' }
];

const typeScale = [
  { name: 'Display', css: 'clamp(58px, 12vw, 184px) / 0.92, weight 700, tracking -0.05em', sample: 'Say hello.', size: 'clamp(40px, 7vw, 96px)' },
  { name: 'Page title', css: 'clamp(50px, 9vw, 136px) / 0.94, weight 700, tracking -0.045em', sample: 'Day One Journal', size: 'clamp(34px, 5vw, 64px)' },
  { name: 'Statement', css: 'clamp(32px, 4.6vw, 68px) / 1.02, weight 700, tracking -0.035em', sample: 'Front ends that hold up.', size: 'clamp(26px, 3.4vw, 44px)' },
  { name: 'Hero sentence', css: 'clamp(25px, 3.5vw, 52px) / 1.12, weight 700, tracking -0.03em', sample: 'Hi, I’m João, a Software Engineer.', size: 'clamp(22px, 2.6vw, 34px)' },
  { name: 'Body', css: '19px / 1.45 (17px on phones), weight 400', sample: 'I build web apps that keep working when the network doesn’t.', size: '19px' },
  { name: 'Label', css: '19px / 1.45, weight 700', sample: '2024 to 2025 · Automattic', size: '19px' }
];

const tokens = `:root {
  --sea: #bfe8dc;
  --navy: #0b2b3a;
  --coral: #ff7f6b;
  --blue: #2456d6;
  --paper: #ffffff;
  --mist: #eef4f3;
  --font: 'Space Grotesk Variable', system-ui, sans-serif;
  --pad: clamp(22px, 6vw, 96px); /* page gutter */
  --overlap: 44px;               /* room corner radius and overlap */
}`;

export default function DesignSystemPost() {
  return (
    <PostShell
      slug={post.slug}
      facts={[
        { label: 'Topic', value: post.topic },
        { label: 'Reading time', value: '[N MINUTES]' },
        { label: 'Last reviewed', value: '[MONTH YEAR]' },
        { label: 'Source', value: 'app/globals.css' }
      ]}
      contents={[
        { id: 'principles', label: 'Principles' },
        { id: 'name', label: 'Name' },
        { id: 'colour', label: 'Colour' },
        { id: 'type', label: 'Type' },
        { id: 'space', label: 'Space and shape' },
        { id: 'links', label: 'Links and buttons' },
        { id: 'components', label: 'Components' },
        { id: 'voice', label: 'Voice' },
        { id: 'motion', label: 'Motion' },
        { id: 'tokens', label: 'Tokens' }
      ]}
    >
      <p className="lede">[OPENING PARAGRAPH: WHY YOU WROTE THE SYSTEM DOWN, AND WHO IT IS FOR]</p>

      <h2 id="principles">Principles</h2>
      <p>
        <strong>One scroll, few clicks.</strong> The main page is a sequence of full-screen rooms. Everything a visitor
        needs is reachable by scrolling; links are for going deeper.
      </p>
      <p>
        <strong>One typeface, six colours.</strong> Hierarchy comes from size and weight, never from a second font.
        Coral is the only accent and is used sparingly.
      </p>
      <p>
        <strong>Content before chrome.</strong> There is no header bar. Navigation lives in the opening sentence and
        behind a small menu button; contact links sit quietly on the left edge.
      </p>
      <p>
        <strong>It has to hold up.</strong> Every page works without JavaScript, at phone width, with reduced motion,
        and by keyboard.
      </p>

      <h2 id="name">Name</h2>
      <p>The name is the logo. There is no separate mark.</p>
      <div className="specimen">
        <div style={{ fontSize: 'clamp(40px, 6vw, 84px)', lineHeight: 1, fontWeight: 700, letterSpacing: '-0.04em' }}>
          João Santos
        </div>
      </div>
      <p>
        Always the full name, in sentence case, in bold Space Grotesk, with the accent on the a. Never all capitals and
        never abbreviated. The role beside it is “Software Engineer”.
      </p>

      <h2 id="colour">Colour</h2>
      <p>Each colour has one job. Rooms take a whole colour as their ground; text is always navy or paper.</p>
      <div className="swatches">
        {colours.map((colour) => (
          <div key={colour.name} className="swatch" style={{ background: colour.hex, color: colour.ink }}>
            <strong>{colour.name}</strong>
            <span>
              {colour.hex} · <code>{colour.token}</code>
            </span>
            <span>{colour.use}</span>
          </div>
        ))}
      </div>
      <h3>Contrast</h3>
      <p>Every text pairing in use clears the 4.5 : 1 minimum for body text.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Pairing</th>
              <th scope="col">Contrast ratio</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((row) => (
              <tr key={row.pair}>
                <td>{row.pair}</td>
                <td>{row.ratio}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="type">Type</h2>
      <p>
        Space Grotesk, self-hosted as a variable font, at weights 400, 500 and 700. Large sizes are fluid: they scale
        with the viewport between a minimum and a maximum.
      </p>
      <div className="specimen">
        {typeScale.map((step) => (
          <div key={step.name}>
            <small>
              {step.name} · {step.css}
            </small>
            <div
              style={{
                fontSize: step.size,
                lineHeight: 1.05,
                fontWeight: step.name === 'Body' ? 400 : 700,
                letterSpacing: step.name === 'Body' || step.name === 'Label' ? 0 : '-0.035em'
              }}
            >
              {step.sample}
            </div>
          </div>
        ))}
      </div>

      <h2 id="space">Space and shape</h2>
      <p>
        One fluid gutter, <code>--pad</code>, sets the left and right edge of every page: 22px on a phone, growing to
        96px on a wide screen. Rooms have 72px of padding above their content.
      </p>
      <p>
        Shapes are round. Rooms and page sections have a 44px top radius and overlap the section above by the same
        44px, which is what makes them read as a stack of cards. Cards use 28px, frames 18 to 22px, and buttons are
        fully rounded pills. Rules are 3px navy lines.
      </p>

      <h2 id="links">Links and buttons</h2>
      <p>There are four kinds of link, and no others.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Kind</th>
              <th scope="col">Looks like</th>
              <th scope="col">Rule</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Primary</th>
              <td>
                <span className="email-pill" style={{ fontSize: 19, minHeight: 52, whiteSpace: 'nowrap' }}>
                  Email pill
                </span>
              </td>
              <td>The coral pill. Only for email, and only once on a page. Nothing else is coral and filled.</td>
            </tr>
            <tr>
              <th scope="row">Go deeper</th>
              <td>
                <span className="more-link" style={{ textDecoration: 'underline' }}>
                  Read the case study
                  <Icon name="arrow" />
                </span>
              </td>
              <td>
                Bold text with an arrow, for moving to another page. Cards that link show the arrow alone.
              </td>
            </tr>
            <tr>
              <th scope="row">In a sentence</th>
              <td>
                <span className="hero__sentence" style={{ fontSize: 19 }}>
                  read the <a href="/case-studies/">case studies</a>
                </span>
              </td>
              <td>A coral underline on the linked words, used where the links are the navigation.</td>
            </tr>
            <tr>
              <th scope="row">Utility</th>
              <td>
                <SocialIcons />
              </td>
              <td>Bare line icons for contact and the white menu disc. No labels, a 44px tap area each.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Controls inside a demo, such as “Send a request”, are navy pills. They are buttons that do something on the
        page, not links.
      </p>

      <h2 id="components">Components</h2>
      <h3>Contact icons</h3>
      <p>
        Bare line icons at 22px inside 44px tap targets. On the left edge of a first screen they stack above a thin
        rule.
      </p>
      <div className="specimen specimen--row">
        <SocialIcons />
        <span className="icon-link">
          <Icon name="menu" />
        </span>
      </div>
      <h3>Screenshot frame</h3>
      <p>A browser frame and an overlapping phone frame. Until a real screenshot is supplied it draws a placeholder.</p>
      <div className="specimen">
        <ScreenshotSlot label="Product" />
      </div>
      <h3>Rows</h3>
      <p>Lists of roles, posts and case studies share one pattern: a label, a large name and a one-line description.</p>
      <div className="specimen">
        <div className="rows">
          <div>
            <span className="rows__when">2016 – 2019</span>
            <span className="rows__name">Bynder</span>
            <span className="rows__line">Senior Frontend Engineer.</span>
          </div>
        </div>
      </div>

      <h2 id="voice">Voice</h2>
      <p>First person, plain words, specific claims.</p>
      <div className="swatches">
        <div className="swatch" style={{ background: '#FFFFFF', justifyContent: 'flex-start', gap: 8 }}>
          <strong>Write</strong>
          <span>I shipped features for a journaling app people trust with their private writing.</span>
          <span>I led a team and moved a CRM onto microfrontends.</span>
        </div>
        <div className="swatch" style={{ background: '#EEF4F3', justifyContent: 'flex-start', gap: 8 }}>
          <strong>Avoid</strong>
          <span>A passionate engineer leveraging cutting-edge technologies to deliver solutions.</span>
          <span>João is a results-driven professional with a proven track record.</span>
        </div>
      </div>

      <h2 id="motion">Motion</h2>
      <p>
        There is one movement on the site: each room pins while the next slides over it. A room taller than the screen
        pins by its bottom edge so nothing is cut off. The effect is switched off below 900px wide and for anyone who
        asks their system for reduced motion; the rooms then scroll normally.
      </p>

      <h2 id="tokens">Tokens</h2>
      <p>The whole system is a handful of custom properties at the top of the stylesheet.</p>
      <pre>
        <code>{tokens}</code>
      </pre>
    </PostShell>
  );
}
