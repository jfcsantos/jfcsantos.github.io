import { Menu } from '@/components/Menu';
import { RoomStack } from '@/components/RoomStack';
import { ScreenshotSlot } from '@/components/ScreenshotSlot';
import { SideRail } from '@/components/SideRail';
import { SocialList } from '@/components/SocialLinks';
import { doors, earlierRoles, projects, services, site } from '@/content/data';

export default function HomePage() {
  return (
    <>
      <Menu />
      <main>
        <RoomStack>
          <section className="room room--hero t-sea" aria-labelledby="hero-title">
            <SideRail full />
            <a className="site-name" href="/">
              {site.name}
            </a>
            <h1 className="hero__sentence" id="hero-title">
              Hi, I&apos;m João, a {site.role}. Scroll for my <a href="#work">work</a>, read the{' '}
              <a href="/case-studies/">case studies</a>, dig into my <a href="/posts/">posts</a> on system design, or
              try the <a href="/tools/">tools</a> I&apos;ve built.
            </h1>
            <p className="hero__psst">*psst, Links are in the sentence</p>
          </section>

          <section className="room t-paper" aria-labelledby="services-title">
            <div className="label" id="services-title">
              What I do
            </div>
            <h2 className="statement">I help product teams ship front ends that hold up in real use.</h2>
            <div className="services">
              {services.map((service, index) => (
                <div key={service.title}>
                  <span>0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                </div>
              ))}
            </div>
            <p>{site.location}</p>
          </section>

          {projects.map((project, index) => (
            <section
              key={project.slug}
              id={index === 0 ? 'work' : undefined}
              className={`room project t-${project.theme}`}
              aria-labelledby={`${project.slug}-title`}
            >
              <div className="room__head">
                <span className="label">
                  0{index + 1} · {project.tag}
                </span>
                <span>
                  {project.when} · {project.company}
                </span>
              </div>
              <div className="project__body">
                <div className="project__text">
                  <h2 id={`${project.slug}-title`}>{project.name}</h2>
                  <p>{project.blurb}</p>
                  <a className="button" href={`/case-studies/${project.slug}/`}>
                    Read the case study
                  </a>
                </div>
                <ScreenshotSlot label={project.name} image={project.image} mobileImage={project.mobileImage} />
              </div>
              <div className="facts">
                <div>
                  <strong>Stack</strong>
                  {project.stack}
                </div>
                <div>
                  <strong>Hardest problem</strong>
                  {project.hardest}
                </div>
                <div>
                  <strong>What I&apos;d do differently</strong>
                  {project.differently}
                </div>
              </div>
            </section>
          ))}

          <section className="room t-paper" aria-labelledby="earlier-title">
            <h2 className="label" id="earlier-title">
              Before that
            </h2>
            <div className="rows">
              {earlierRoles.map((role) => (
                <div key={role.company}>
                  <span className="rows__when">{role.when}</span>
                  <span className="rows__name">{role.company}</span>
                  <span className="rows__line">{role.line}</span>
                </div>
              ))}
            </div>
            <p>
              Nine roles, seven companies, twelve years. <a href="/work/">See the full history</a>
            </p>
          </section>

          <section className="room t-navy" aria-labelledby="more-title">
            <div className="label">There&apos;s more</div>
            <h2 className="statement" id="more-title">
              Three more places to look.
            </h2>
            <div className="doors">
              {doors.map((door) => (
                <a key={door.title} className={`door t-${door.theme}`} href={door.url}>
                  <h3>{door.title}</h3>
                  <span>
                    {door.body}
                    <strong>Open {door.title.toLowerCase()}</strong>
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section className="room t-sea" id="contact" aria-labelledby="contact-title">
            <div className="label">That&apos;s the scroll</div>
            <div>
              <h2 className="hello" id="contact-title">
                Say hello.
              </h2>
              <a className="email-pill" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
            <SocialList />
          </section>
        </RoomStack>
      </main>
    </>
  );
}
