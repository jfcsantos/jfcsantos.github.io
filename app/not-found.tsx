import { ContactFooter, TopBand } from '@/components/PageChrome';

export default function NotFound() {
  return (
    <>
      <TopBand />
      <main>
        <header className="page-head t-navy">
          <div className="crumbs">404</div>
          <h1>That page took a different path.</h1>
          <p className="page-head__summary">
            The link might be broken or the page has moved. <a href="/">Go back home</a> or{' '}
            <a href="/work/">see my work history</a>.
          </p>
        </header>
      </main>
      <ContactFooter />
    </>
  );
}
