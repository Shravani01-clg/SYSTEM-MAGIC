import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { COMPANY } from '../data/content';
import { btnPrimary } from '../lib/ui';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Catalogue', to: '/catalogue' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Clients', to: '/clients' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

const QUICK_SEARCH_ITEMS = [
  { label: 'Catalogue — All Products', to: '/catalogue', keywords: 'products t-shirts polos hoodies caps umbrellas bags jackets' },
  { label: 'Printing Capabilities', to: '/capabilities', keywords: 'screen printing embroidery dtf sublimation heat press' },
  { label: 'Clients & Brands', to: '/clients', keywords: 'clients portfolio brands corporate' },
  { label: 'Factory Gallery', to: '/gallery', keywords: 'gallery photos workshop factory mandai' },
  { label: 'Blog & Guides', to: '/blog', keywords: 'blog articles news guides apparel' },
  { label: 'About Systemagic', to: '/about', keywords: 'about company story pune mandai wakad iso' },
  { label: 'FAQ — MOQ, Pricing & Artwork', to: '/faq', keywords: 'faq moq minimum price pricing gst artwork samples delivery' },
  { label: 'Contact Sales Desks', to: '/contact', keywords: 'contact phone whatsapp address email mandai wakad' },
  { label: 'Request a Quote', to: '/quote', keywords: 'quote bulk order estimate rfq' },
  { label: 'Quote Bag', to: '/quote-bag', keywords: 'bag cart selected items' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoBroken, setLogoBroken] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [desk, setDesk] = useState<'Mandai' | 'Wakad'>('Mandai');
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const matches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return QUICK_SEARCH_ITEMS.slice(0, 6);
    return QUICK_SEARCH_ITEMS.filter((item) =>
      `${item.label} ${item.keywords}`.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      navigate('/catalogue');
      setSearchOpen(false);
      return;
    }
    if (matches.length > 0) {
      navigate(matches[0].to);
    } else {
      navigate(`/catalogue?q=${encodeURIComponent(q)}`);
    }
    setSearchOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-200 ${
        scrolled
          ? 'border-line/90 bg-white/95 shadow-xs backdrop-blur-md'
          : 'border-line bg-white'
      }`}
    >
      <div className="container-page">
        {/* Top tier: Larger Search (left) · Brand (center) · Utilities & CTA (right) */}
        <div className="grid h-[74px] grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div ref={searchWrapRef} className="relative flex items-center">
            <form
              onSubmit={handleSearch}
              role="search"
              aria-label="Search site"
              className="hidden w-full max-w-[340px] items-center border-b-2 border-line/80 pb-1.5 transition-colors focus-within:border-[#c2410c] md:flex"
            >
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search products, MOQ, services..."
                className="w-full bg-transparent text-[14.5px] text-gunmetal placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[16px] text-gunmetal/75 transition-colors hover:bg-[#fff7f2] hover:text-[#c2410c]"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>
            </form>

            {/* Live instant search dropdown */}
            {searchOpen && (
              <div className="absolute left-0 top-full z-50 mt-2 hidden w-full max-w-[340px] overflow-hidden rounded-xl border border-line bg-white shadow-lg md:block">
                <ul className="max-h-72 overflow-y-auto py-1.5">
                  {matches.length > 0 ? (
                    matches.map((item) => (
                      <li key={item.to}>
                        <button
                          type="button"
                          onClick={() => {
                            navigate(item.to);
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex w-full items-center justify-between px-4 py-2.5 text-left text-[13.5px] font-medium text-gunmetal transition-colors hover:bg-[#fff7f2] hover:text-[#c2410c]"
                        >
                          <span>{item.label}</span>
                          <span aria-hidden="true" className="text-muted">→</span>
                        </button>
                      </li>
                    ))
                  ) : (
                    <li className="px-4 py-3 text-[13px] text-muted">
                      No quick match. Press Enter to browse the{' '}
                      <span className="font-semibold text-gunmetal">Catalogue</span>.
                    </li>
                  )}
                </ul>
              </div>
            )}

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-gunmetal transition-colors hover:border-[#c2410c] hover:text-[#c2410c] md:hidden"
            >
              <span className="font-mono text-sm">{menuOpen ? '✕' : '☰'}</span>
            </button>
          </div>

          <Link to="/" className="flex items-center justify-center gap-2.5">
            {!logoBroken && (
              <img
                src="/images/company/logo.png"
                alt={COMPANY.legalName}
                onError={() => setLogoBroken(true)}
                className="h-8 w-auto object-contain"
              />
            )}
            <span className="font-sans text-[20px] font-bold tracking-[0.26em] text-gunmetal uppercase">
              Systemagic
            </span>
          </Link>

          <div className="flex items-center justify-end gap-3">
            <label className="hidden items-center gap-1.5 text-[12.5px] font-medium text-gunmetal/75 lg:flex">
              <span className="sr-only">Select Pune desk</span>
              <select
                value={desk}
                onChange={(e) => setDesk(e.target.value as 'Mandai' | 'Wakad')}
                className="cursor-pointer bg-transparent pr-1 font-semibold text-gunmetal focus:outline-none"
              >
                <option value="Mandai">Mandai</option>
                <option value="Wakad">Wakad</option>
              </select>
            </label>

            <span className="hidden h-4 w-px bg-line lg:inline-block" aria-hidden="true" />

            <Link
              to="/quote-bag"
              aria-label="Quote bag"
              className="relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13.5px] font-semibold text-gunmetal transition-colors hover:text-[#c2410c]"
            >
              <span>Bag</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c2410c] px-1 text-[10px] font-bold text-white">
                0
              </span>
            </Link>

            <Link to="/quote" className={`${btnPrimary} hidden text-[13px] sm:inline-flex`}>
              Quote
            </Link>
          </div>
        </div>

        {/* Bottom tier: Centered horizontal links */}
        <nav
          aria-label="Primary"
          className="hidden items-center justify-center gap-7 border-t border-line/60 py-2.5 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-0.5 text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-gunmetal after:absolute after:inset-x-0 after:-bottom-[11px] after:h-[2px] after:bg-[#c2410c]'
                    : 'text-gunmetal/65 hover:text-[#c2410c]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-line bg-white px-4 py-4 shadow-lg md:hidden"
        >
          <form onSubmit={handleSearch} className="mb-3 flex items-center border-b-2 border-line pb-2 focus-within:border-[#c2410c]">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, MOQ, services..."
              className="w-full bg-transparent text-[15px] text-gunmetal placeholder:text-muted focus:outline-none"
            />
            <button type="submit" aria-label="Search" className="px-2 text-[#c2410c]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
          </form>

          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-[14.5px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#fff7f2] text-[#c2410c]'
                      : 'text-gunmetal/80 hover:bg-mist hover:text-gunmetal'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-3 flex gap-2 border-t border-line pt-3">
            <Link
              to="/quote-bag"
              className="flex-1 rounded-md border border-line px-3 py-2 text-center text-[13.5px] font-semibold text-gunmetal"
            >
              Quote Bag
            </Link>
            <Link to="/quote" className={`${btnPrimary} flex-1 text-center text-[13.5px]`}>
              Request Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}