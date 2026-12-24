import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { btnPrimary, btnSecondary } from '../lib/ui';
import { usePageMeta } from '../lib/meta';

export function NotFound() {
  usePageMeta('Page not found — Systemagic Printers');
  return (
    <>
      <PageHero
        eyebrow="404"
        title="This page could not be found."
        intro="The link may be old, or the product may have moved. Browse the catalogue or request a quote instead."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Not found' }]}
      />
      <div className="container-page py-12">
        <div className="flex flex-wrap gap-3">
          <Link to="/catalogue" className={btnPrimary}>
            Browse the catalogue
          </Link>
          <Link to="/" className={btnSecondary}>
            Back to home
          </Link>
        </div>
      </div>
    </>
  );
}
