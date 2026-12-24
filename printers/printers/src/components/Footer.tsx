import { Link } from 'react-router-dom';
import { COMPANY } from '../data/content';
import { CATEGORIES } from '../data/products';

const COMPANY_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Clients', to: '/clients' },
  { label: 'Gallery / Our Work', to: '/gallery' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact Us', to: '/contact' },
];

const SUPPORT_LINKS = [
  { label: 'Request Final Quote', to: '/quote' },
  { label: 'Quote Bag', to: '/quote-bag' },
  { label: 'Shipping & Delivery', to: '/shipping' },
  { label: 'Cancellation & Refund', to: '/cancellation-refund' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#f2f6f9]">
      <div className="container-page py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex flex-col leading-none" aria-label={`${COMPANY.name} — home`}>
              <span className="font-serif text-[19px] font-medium tracking-[0.16em] text-gunmetal">
                SYSTEMAGIC PRINTERS
              </span>
              <span className="mt-1.5 text-[8.5px] font-medium tracking-[0.28em] text-gunmetal/55">
                {COMPANY.descriptor}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-muted">
              Factory-direct corporate apparel, caps, umbrellas and backpacks. Commercial printing and
              embroidery from our Mandai works in Pune, with a branch at Wakad for PCMC and the IT corridor.
            </p>
            <address className="mt-5 space-y-2 text-[12.5px] not-italic leading-relaxed text-muted">
              <p>
                <span className="font-medium text-gunmetal">Head Office:</span> 2nd Floor, Ankita Chambers, 351,
                Chhatrapati Shivaji Maharaj Rd, Mandai, Shukrawar Peth, Pune 411002
              </p>
              <p>
                <span className="font-medium text-gunmetal">Branch:</span> Shop No. 01, Shivaji Chowk, Hinjawadi
                Road, Wakad, Pune 411057
              </p>
              <p>
                <a href={`tel:${COMPANY.phoneMandaiRaw}`} className="transition-colors hover:text-yinmn">
                  {COMPANY.phoneMandai}
                </a>{' '}
                ·{' '}
                <a href={`tel:${COMPANY.phoneWakadRaw}`} className="transition-colors hover:text-yinmn">
                  {COMPANY.phoneWakad}
                </a>{' '}
                ·{' '}
                <a href={`mailto:${COMPANY.email}`} className="transition-colors hover:text-yinmn">
                  {COMPANY.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gunmetal">Catalogue</h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-muted">
              <li>
                <Link to="/catalogue" className="transition-colors hover:text-yinmn">
                  All 17 products
                </Link>
              </li>
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/catalogue?category=${category.id}`}
                    className="transition-colors hover:text-yinmn"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gunmetal">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-muted">
              {COMPANY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-yinmn">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gunmetal">Support</h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-muted">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-yinmn">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[12px] leading-relaxed text-muted">{COMPANY.hours}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#dbe4ec] pt-6 text-[11.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {COMPANY.legalName}. All rights reserved.</p>
          <p>100% B2B GST invoicing · Pune, PCMC &amp; Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}
