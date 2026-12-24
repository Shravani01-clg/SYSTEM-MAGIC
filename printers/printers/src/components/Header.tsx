import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ANNOUNCEMENTS, COMPANY } from '../data/content';
import { CATEGORIES, FEATURED_PRODUCTS, PRODUCTS } from '../data/products';
import { useQuoteBag } from '../lib/bag';
import { cn } from '../lib/format';

const PRIMARY_LINKS = [
  { label: 'Featured', to: '/#featured' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Clients', to: '/clients' },
  { label: 'FAQ', to: '/faq' },
];

const MOBILE_LINKS = [
  { label: 'Featured', to: '/#featured' },
  { label: 'Catalogue', to: '/catalogue' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Clients', to: '/clients' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

function BagIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.2 6.8h11.6l.9 9.4a1.2 1.2 0 0 1-1.2 1.3H4.5a1.2 1.2 0 0 1-1.2-1.3l.9-9.4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M7.2 6.8V5.4a2.8 2.8 0 0 1 5.6 0v1.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Header() {
  const { count } = useQuoteBag();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  const isActive = (to: string) => {
    if (to === '/#featured') return location.pathname === '/' && location.hash === '#featured';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <>
      {/* Slim dark announcement strip */}
      <div className="bg-[#1d2836] text-white">
        <div className="container-page flex h-8 items-center justify-center gap-2 text-[10.5px] font-medium tracking-[0.03em] text-white/85 sm:gap-3 sm:text-[11px]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-sienna" />
            {ANNOUNCEMENTS[0]}
          </span>
          <span aria-hidden="true" className="text-white/30">
            •
          </span>
          <span className="hidden whitespace-nowrap md:inline">{ANNOUNCEMENTS[1]}</span>
          <span aria-hidden="true" className="hidden text-white/30 md:inline">
            •
          </span>
          <span className="whitespace-nowrap">{ANNOUNCEMENTS[2]}</span>
        </div>
      </div>

      {/* Main navigation */}
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="container-page grid h-[62px] grid-cols-[1fr_auto_1fr] items-center gap-2 sm:h-[70px]">
          {/* Left: desktop nav / mobile menu button */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="-ml-1 grid h-10 w-10 place-items-center rounded-md text-gunmetal transition-colors hover:bg-mist lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <svg viewBox="0 0 22 22" className="h-5 w-5" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                ) : (
                  <path d="M3.5 6.5h15M3.5 11h15M3.5 15.5h15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                )}
              </svg>
            </button>

            <nav aria-label="Primary" className="hidden items-center gap-7 text-[13px] font-medium text-gunmetal/80 lg:flex">
              {PRIMARY_LINKS.slice(0, 1).map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'relative py-1 transition-colors hover:text-yinmn',
                    isActive(link.to) && 'text-yinmn',
                  )}
                >
                  {link.label}
                </Link>
              ))}

              {/* Catalogue with mega-menu */}
              <div className="group relative">
                <Link
                  to="/catalogue"
                  className={cn(
                    'inline-flex items-center gap-1 py-1 transition-colors hover:text-yinmn',
                    isActive('/catalogue') && 'text-yinmn',
                  )}
                  aria-haspopup="true"
                >
                  Catalogue
                  <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 opacity-60" fill="none" aria-hidden="true">
                    <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>

                <div className="invisible absolute -left-24 top-full z-50 translate-y-1 pt-3 opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="w-[780px] max-w-[calc(100vw-2.5rem)] rounded-lg border border-line bg-white p-6 shadow-[0_24px_60px_rgba(41,50,65,0.14)]">
                    <div className="grid grid-cols-12 gap-6">
                      <div className="col-span-8 grid grid-cols-4 gap-5">
                        {CATEGORIES.map((category) => {
                          const items = PRODUCTS.filter((p) => p.category === category.id);
                          return (
                            <div key={category.id}>
                              <Link
                                to={`/catalogue?category=${category.id}`}
                                className="text-[10px] font-semibold uppercase tracking-[0.14em] text-yinmn hover:text-yinmn-dark"
                              >
                                {category.short}
                              </Link>
                              <ul className="mt-3 space-y-2">
                                {items.slice(0, 4).map((product) => (
                                  <li key={product.slug}>
                                    <Link
                                      to={`/catalogue/${product.slug}`}
                                      className="block text-[12px] leading-snug text-gunmetal/80 transition-colors hover:text-yinmn"
                                    >
                                      {product.name}
                                    </Link>
                                  </li>
                                ))}
                                {items.length > 4 && (
                                  <li>
                                    <Link
                                      to={`/catalogue?category=${category.id}`}
                                      className="text-[11.5px] font-medium text-yinmn hover:underline"
                                    >
                                      + {items.length - 4} more
                                    </Link>
                                  </li>
                                )}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                      <div className="col-span-4 rounded-md bg-mist p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                          Starting from
                        </p>
                        <ul className="mt-3 space-y-3">
                          {FEATURED_PRODUCTS.slice(0, 3).map((product) => (
                            <li key={product.slug}>
                              <Link
                                to={`/catalogue/${product.slug}`}
                                className="flex items-center gap-3 group/item"
                              >
                                <img
                                  src={product.image}
                                  alt=""
                                  className="h-11 w-11 rounded object-cover"
                                  loading="lazy"
                                />
                                <span className="min-w-0">
                                  <span className="block truncate text-[12px] font-medium text-gunmetal group-hover/item:text-yinmn">
                                    {product.name}
                                  </span>
                                  <span className="block text-[11px] text-muted">
                                    ₹{product.price} / pc · MOQ {product.moq}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          to="/catalogue"
                          className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-yinmn hover:text-yinmn-dark"
                        >
                          View all 17 products →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {PRIMARY_LINKS.slice(1).map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'relative py-1 transition-colors hover:text-yinmn',
                    isActive(link.to) && 'text-yinmn',
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Centre: wordmark */}
          <Link
            to="/"
            className="flex flex-col items-center text-center leading-none"
            aria-label={`${COMPANY.name} — home`}
          >
            <span className="font-serif text-[15px] font-medium tracking-[0.13em] text-gunmetal sm:text-[19px] sm:tracking-[0.17em] lg:text-[21px]">
              SYSTEMAGIC PRINTERS
            </span>
            <span className="mt-1 text-[7.5px] font-medium tracking-[0.24em] text-gunmetal/55 sm:text-[8.5px] sm:tracking-[0.3em]">
              {COMPANY.descriptor}
            </span>
          </Link>

          {/* Right: quote bag */}
          <div className="flex items-center justify-end">
            <Link
              to="/quote-bag"
              aria-label={`Quote Bag, ${count} unit${count === 1 ? '' : 's'}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#c7d4e0] bg-white px-2.5 py-2 text-[12px] font-medium text-gunmetal transition-colors duration-200 hover:border-yinmn hover:text-yinmn sm:gap-2 sm:px-3.5 sm:text-[12.5px]"
            >
              <BagIcon className="h-4 w-4 text-yinmn sm:hidden" />
              <span className="hidden sm:inline">Quote Bag</span>
              <span className="tabular-nums">({count})</span>
            </Link>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={cn(
            'overflow-hidden border-t border-line bg-white transition-[max-height,opacity] duration-300 ease-out lg:hidden',
            menuOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0',
          )}
        >
          <nav aria-label="Mobile" className="container-page max-h-[calc(80vh-1px)] overflow-y-auto py-4">
            <ul className="grid grid-cols-2 gap-x-4">
              {MOBILE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="block border-b border-line/70 py-3 text-[14px] font-medium text-gunmetal transition-colors hover:text-yinmn"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Shop by category</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  to={`/catalogue?category=${category.id}`}
                  className="rounded-md border border-line bg-mist px-3 py-2 text-[12px] font-medium text-gunmetal transition-colors hover:border-yinmn hover:text-yinmn"
                >
                  {category.short}
                </Link>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 pb-2">
              <Link
                to="/quote"
                className="rounded-md bg-yinmn px-4 py-3 text-center text-[13px] font-semibold text-white transition-colors hover:bg-yinmn-dark"
              >
                Request Final Quote
              </Link>
              <a
                href={`tel:${COMPANY.phoneMandaiRaw}`}
                className="rounded-md border border-line px-4 py-3 text-center text-[13px] font-semibold text-gunmetal transition-colors hover:border-yinmn hover:text-yinmn"
              >
                Call {COMPANY.phoneMandai}
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
