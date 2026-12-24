import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { CLIENTS, COMPANY, STATS, TECHNIQUES } from '../data/content';
import { HOME_TABS, PRODUCTS, type CategoryId } from '../data/products';
import { cn } from '../lib/format';
import { usePageMeta } from '../lib/meta';
import { btnPrimary, btnSecondary } from '../lib/ui';

type TabId = 'all' | CategoryId;

const HERO_SLIDES = [
  {
    image: '/images/products/promotional-hoodies.jpg',
    name: 'Hoodies & Sweatshirts',
    methods: 'Screen print · Embroidery · DTF',
    alt: 'Stacked grey corporate hoodies with an embroidered chest logo on a stone display block',
  },
  {
    image: '/images/products/customized-polo-t-shirts.jpg',
    name: 'Polo T-Shirts',
    methods: 'Embroidery · Screen print',
    alt: 'Navy corporate polo t-shirt with an embroidered logo on a stone display block',
  },
  {
    image: '/images/products/corporate-promotional-caps.jpg',
    name: 'Caps & Headwear',
    methods: 'Embroidery · Appliqué',
    alt: 'Navy and off-white corporate caps with embroidered logos',
  },
  {
    image: '/images/products/laptop-bags.jpg',
    name: 'Laptop Backpacks',
    methods: 'Screen print · Embroidery · Patches',
    alt: 'Black padded corporate laptop backpack on a stone display block',
  },
  {
    image: '/images/products/corporate-promotional-umbrellas.jpg',
    name: 'Umbrellas',
    methods: 'Screen print · Digital transfer',
    alt: 'Navy corporate umbrella with a printed logo and wooden handle',
  },
  {
    image: '/images/products/corporate-t-shirt.jpg',
    name: 'Round-Neck T-Shirts',
    methods: 'Screen print · DTF · Sublimation',
    alt: 'Corporate round-neck t-shirt with a printed chest logo on a stone display block',
  },
];

const SLIDE_INTERVAL_MS = 3200;

/** Hero slideshow: one product image slides in at a time, pauses on hover, and the image zooms slightly in place. */
function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="relative h-full min-h-[280px] w-full overflow-hidden bg-[#efe2cf] sm:min-h-[380px] lg:min-h-[560px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="What we print on"
    >
      <div
        className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.name}
            className="group relative h-full w-full shrink-0 overflow-hidden"
            aria-hidden={index !== active}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${HERO_SLIDES.length}`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              width={1024}
              height={1024}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.07] group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:translate-y-0"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/35 to-transparent pt-16 pb-4 sm:pb-5">
              <div className="mx-4 inline-flex flex-col rounded-md bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-sm sm:mx-5">
                <span className="text-[10px] font-semibold tracking-[0.18em] text-yinmn uppercase">Printed on</span>
                <span className="mt-0.5 font-serif text-[18px] leading-tight text-gunmetal sm:text-[20px]">{slide.name}</span>
                <span className="mt-0.5 text-[11px] text-muted">{slide.methods}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute right-4 bottom-4 z-10 flex items-center gap-1.5 sm:right-5">
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.name}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show ${slide.name}`}
            aria-current={index === active}
            className={cn(
              'h-1.5 rounded-full transition-all duration-300',
              index === active ? 'w-6 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/85',
            )}
          />
        ))}
      </div>
    </div>
  );
}

function matchesQuery(product: (typeof PRODUCTS)[number], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [product.name, product.shortDescription, product.cardLabel, product.categoryLabel, product.specLine ?? '', ...product.keywords]
    .join(' ')
    .toLowerCase()
    .includes(q);
}

export function Home() {
  usePageMeta(
    'Systemagic Printers — Custom B2B Printing & Corporate Merchandise, Pune',
    'Factory-direct corporate apparel, caps, umbrellas and laptop backpacks from Systemagic Printers, Pune. Pantone true-colour matching, 24–48h digital mockups and MOQ-ready bulk pricing.',
  );

  const [activeTab, setActiveTab] = useState<TabId>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (activeTab !== 'all' && product.category !== activeTab) return false;
      return matchesQuery(product, query);
    });
  }, [activeTab, query]);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="border-b border-[#d5e4ef]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[48fr_52fr]">
          <div className="flex flex-col justify-center bg-[linear-gradient(155deg,#eef6fc_0%,#e4f1fa_55%,#d9eaf5_100%)] px-5 py-10 sm:px-8 sm:py-12 lg:py-16 lg:pl-[max(2.5rem,calc((100vw-1200px)/2))] lg:pr-12">
            <p className="eyebrow text-yinmn">Custom B2B Printing &amp; Corporate Merchandise</p>
            <h1 className="mt-4 font-serif text-[36px] leading-[1.06] tracking-[-0.01em] text-gunmetal sm:text-[42px] lg:text-[40px] xl:text-[46px]">
              Precision. Efficiency.
              <br />
              Your Branded Fleet.
            </h1>
            <p className="mt-5 max-w-[50ch] text-[13.5px] leading-relaxed text-gunmetal/75 sm:text-[14.5px]">
              Factory-direct corporate apparel, caps, umbrellas, and laptop backpacks with Pantone
              true-colour matching, 24–48h digital mockups, and MOQ-ready bulk pricing.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#featured" className={btnPrimary}>
                Browse Featured Products
              </a>
              <Link to="/catalogue" className={btnSecondary}>
                Explore 17-Item Catalogue
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-8 border-t border-[#c3d6e5] pt-6">
              <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-[24px] leading-none text-yinmn sm:text-[27px]">{stat.value}</p>
                    <p className="mt-1.5 text-[10.5px] leading-snug text-gunmetal/60 sm:text-[11px]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <HeroSlideshow />
        </div>
      </section>

      {/* ---------- FEATURED PRODUCTS ---------- */}
      <section id="featured" className="scroll-mt-24 bg-white">
        <div className="container-page py-14 sm:py-16 lg:py-20">
          <Reveal className="text-center">
            <h2 className="font-serif text-[26px] tracking-[0.05em] text-gunmetal sm:text-[32px]">FEATURED PRODUCTS</h2>
            <p className="mx-auto mt-3 max-w-2xl text-[12.5px] leading-relaxed text-muted sm:text-[13.5px]">
              Indicative starting INR prices and minimum order quantities (MOQs) from the Systemagic
              workbook. Click any card to add MOQ units to your Quote Bag.
            </p>
          </Reveal>

          <div className="mt-8 border-b border-line">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div
                role="tablist"
                aria-label="Product categories"
                className="no-scrollbar -mx-5 flex gap-6 overflow-x-auto px-5 lg:mx-0 lg:gap-7 lg:px-0"
              >
                {HOME_TABS.map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        'relative whitespace-nowrap pb-3 text-[12.5px] font-medium transition-colors duration-200',
                        selected ? 'text-yinmn' : 'text-gunmetal/65 hover:text-gunmetal',
                      )}
                    >
                      {tab.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-x-0 bottom-0 h-[2px] rounded-full transition-colors duration-200',
                          selected ? 'bg-yinmn' : 'bg-transparent',
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full pb-0 lg:w-[270px] lg:shrink-0 lg:pb-2.5">
                <label htmlFor="featured-search" className="sr-only">
                  Search products
                </label>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted lg:top-[calc(50%-5px)]"
                >
                  <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="m13.2 13.2 3.3 3.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                  id="featured-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search hoodies, caps, 900D..."
                  className="w-full rounded-md border border-line bg-white py-2.5 pl-9 pr-3 text-[12.5px] text-gunmetal placeholder:text-muted/65 transition-colors focus:border-yinmn focus:outline-none"
                />
              </div>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
              {filtered.map((product, index) => (
                <Reveal key={product.slug} delay={(index % 3) * 60} className="h-full">
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-lg border border-dashed border-[#cbd8e3] bg-mist px-6 py-12 text-center">
              <p className="font-serif text-[20px] text-gunmetal">No products match your search.</p>
              <p className="mt-2 text-[13px] text-muted">
                Try a different keyword, or clear the search to see all 17 products.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveTab('all');
                }}
                className="mt-5 rounded-md border border-yinmn/40 px-4 py-2 text-[12.5px] font-semibold text-yinmn transition-colors hover:bg-yinmn hover:text-white"
              >
                Clear search
              </button>
            </div>
          )}

          <p className="mt-7 text-center text-[11.5px] text-muted">
            Prices are indicative starting prices per piece and exclude GST. Final pricing is confirmed in your
            written quotation.{' '}
            <Link to="/catalogue" className="font-medium text-yinmn hover:underline">
              View the complete catalogue →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- CAPABILITIES TEASER ---------- */}
      <section className="border-y border-[#dbe8f1] bg-[linear-gradient(180deg,#f5fafc_0%,#eaf4fa_100%)]">
        <div className="container-page grid gap-8 py-14 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow text-yinmn">Capabilities</p>
            <h2 className="mt-3 font-serif text-[28px] leading-[1.15] text-gunmetal sm:text-[34px]">
              Six printing methods.
              <br />
              One accountable factory.
            </h2>
            <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-gunmetal/70">
              Automatic screen printing carousels, multi-head computerized embroidery, industrial DTF lines
              and large-format sublimation — all under one roof at our Mandai works in Pune.
            </p>
            <Link
              to="/capabilities"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-yinmn transition-colors hover:text-yinmn-dark"
            >
              Explore capabilities <span aria-hidden="true">→</span>
            </Link>
          </Reveal>

          <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
            {TECHNIQUES.map((technique, index) => (
              <Reveal key={technique.slug} delay={(index % 2) * 60}>
                <Link
                  to={`/capabilities#${technique.slug}`}
                  className="group flex items-start gap-4 border-b border-[#cbdce8] py-4 transition-colors"
                >
                  <span className="mt-0.5 font-serif text-[15px] text-yinmn/60">0{index + 1}</span>
                  <span>
                    <span className="block font-serif text-[19px] text-gunmetal transition-colors group-hover:text-yinmn">
                      {technique.name}
                    </span>
                    <span className="mt-0.5 block text-[12px] leading-relaxed text-muted">{technique.tagline}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CLIENT STRIP ---------- */}
      <section className="bg-white">
        <div className="container-page py-12 sm:py-14">
          <Reveal className="text-center">
            <p className="eyebrow text-yinmn">Trusted by corporate teams</p>
            <h2 className="mt-3 font-serif text-[24px] text-gunmetal sm:text-[28px]">
              Trusted by 240+ IT firms, corporates &amp; institutions
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CLIENTS.slice(0, 10).map((client) => (
              <div
                key={client.name}
                className="flex h-[72px] items-center justify-center rounded-md border border-line bg-white px-4"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  loading="lazy"
                  className="max-h-10 w-auto max-w-[140px] object-contain opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-[12px] text-muted">
            <Link to="/clients" className="font-medium text-yinmn hover:underline">
              See client stories and verified reviews →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="bg-[#2f4869] text-white">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-12 sm:py-14 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow text-powder">Request a quotation</p>
            <h2 className="mt-2 max-w-xl font-serif text-[26px] leading-[1.2] sm:text-[32px]">
              Ready for factory-direct bulk pricing?
            </h2>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-white/70">
              Send your logo artwork and quantities. Our Pune technical sales managers respond within 2 to 4
              business hours with volume tiers and free digital mockups.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/quote"
              className="inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-[13px] font-semibold text-gunmetal transition-colors hover:bg-cyan"
            >
              Request Final Quote
            </Link>
            <a
              href={`tel:${COMPANY.phoneMandaiRaw}`}
              className="inline-flex items-center justify-center rounded-md border border-white/35 px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Call {COMPANY.phoneMandai}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
