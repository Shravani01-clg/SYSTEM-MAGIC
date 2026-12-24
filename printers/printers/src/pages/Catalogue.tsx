import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { CATEGORIES, CATEGORY_BY_ID, HOME_TABS, PRODUCTS, type CategoryId, type Product } from '../data/products';
import { cn } from '../lib/format';
import { usePageMeta } from '../lib/meta';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'moq-asc' | 'name';

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured order' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'moq-asc', label: 'Lowest MOQ first' },
  { value: 'name', label: 'Name: A to Z' },
];

const VALID_CATEGORIES: CategoryId[] = ['apparel', 'caps', 'umbrellas', 'bags'];

function matchesQuery(product: Product, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [
    product.name,
    product.shortDescription,
    product.categoryLabel,
    product.specLine ?? '',
    ...product.keywords,
    ...product.methods,
  ]
    .join(' ')
    .toLowerCase()
    .includes(q);
}

function sortProducts(list: Product[], sort: SortKey): Product[] {
  const copy = [...list];
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => (a.price ?? Number.POSITIVE_INFINITY) - (b.price ?? Number.POSITIVE_INFINITY));
    case 'price-desc':
      return copy.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    case 'moq-asc':
      return copy.sort((a, b) => (a.moq ?? Number.POSITIVE_INFINITY) - (b.moq ?? Number.POSITIVE_INFINITY));
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return copy;
  }
}

const GROUP_ORDER = HOME_TABS.filter((tab): tab is { id: CategoryId; label: string } => tab.id !== 'all').map(
  (tab) => tab.id,
);

export function Catalogue() {
  usePageMeta(
    'Catalogue — 17 Corporate Merchandise Products | Systemagic Printers Pune',
    'Browse all 17 corporate merchandise products: t-shirts, polos, hoodies, sweatshirts, jackets, caps, umbrellas, laptop bags and backpacks. Indicative MOQ pricing and quote requests.',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const activeCategory: 'all' | CategoryId =
    categoryParam && (VALID_CATEGORIES as string[]).includes(categoryParam)
      ? (categoryParam as CategoryId)
      : 'all';

  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('featured');

  const setCategory = (category: 'all' | CategoryId) => {
    if (category === 'all') setSearchParams({}, { replace: true });
    else setSearchParams({ category }, { replace: true });
  };

  const filtered = useMemo(() => {
    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) return false;
      return matchesQuery(product, query);
    });
    return sortProducts(list, sort);
  }, [activeCategory, query, sort]);

  const isGrouped = activeCategory === 'all' && query.trim() === '' && sort === 'featured';

  return (
    <>
      <PageHero
        eyebrow="Direct factory catalogue"
        title="Corporate Printing & Promotional Merchandise"
        intro="All 17 products in the Systemagic catalogue — corporate apparel, caps, umbrellas, laptop bags and backpacks. Products with published indicative prices can be added to your Quote Bag at MOQ; other items are quoted after specification review."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Catalogue' }]}
      />

      <section className="bg-white">
        <div className="container-page py-10 sm:py-12">
          {/* Toolbar */}
          <div className="flex flex-col gap-5 border-b border-line pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="no-scrollbar -mx-5 flex gap-6 overflow-x-auto px-5 lg:mx-0 lg:gap-7 lg:px-0">
              {[{ id: 'all' as const, label: 'All Products' }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.label }))].map(
                (option) => {
                  const active = activeCategory === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setCategory(option.id)}
                      aria-pressed={active}
                      className={cn(
                        'relative whitespace-nowrap pb-3 text-[12.5px] font-medium transition-colors duration-200',
                        active ? 'text-yinmn' : 'text-gunmetal/65 hover:text-gunmetal',
                      )}
                    >
                      {option.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-x-0 bottom-0 h-[2px] rounded-full transition-colors duration-200',
                          active ? 'bg-yinmn' : 'bg-transparent',
                        )}
                      />
                    </button>
                  );
                },
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-[260px]">
                <label htmlFor="catalogue-search" className="sr-only">
                  Search the catalogue
                </label>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                >
                  <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="m13.2 13.2 3.3 3.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                  id="catalogue-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products or fabrics..."
                  className="w-full rounded-md border border-line bg-white py-2.5 pl-9 pr-3 text-[12.5px] text-gunmetal placeholder:text-muted/65 transition-colors focus:border-yinmn focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="catalogue-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="catalogue-sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortKey)}
                  className="w-full rounded-md border border-line bg-white px-3 py-2.5 text-[12.5px] text-gunmetal focus:border-yinmn focus:outline-none sm:w-[180px]"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <p className="mt-4 text-[12px] text-muted">
            {isGrouped
              ? 'Showing all 17 products grouped by category.'
              : `Showing ${filtered.length} of 17 products${activeCategory !== 'all' ? ` in ${CATEGORY_BY_ID[activeCategory].label}` : ''}.`}{' '}
            Prices are indicative starting prices per piece and exclude GST.
          </p>

          {/* Grouped catalogue */}
          {isGrouped ? (
            <div className="mt-10 space-y-14 sm:space-y-16">
              {GROUP_ORDER.map((categoryId) => {
                const category = CATEGORY_BY_ID[categoryId];
                const items = PRODUCTS.filter((product) => product.category === categoryId);
                return (
                  <section key={categoryId} id={`category-${categoryId}`} className="scroll-mt-24">
                    <div className="mb-6 flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h2 className="font-serif text-[24px] text-gunmetal sm:text-[28px]">{category.label}</h2>
                        <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-muted">{category.description}</p>
                      </div>
                      <p className="shrink-0 text-[11.5px] font-medium uppercase tracking-[0.14em] text-muted">
                        {items.length} product{items.length === 1 ? '' : 's'}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
                      {items.map((product, index) => (
                        <Reveal key={product.slug} delay={(index % 3) * 60} className="h-full">
                          <ProductCard product={product} />
                        </Reveal>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : filtered.length > 0 ? (
            <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
              {filtered.map((product, index) => (
                <Reveal key={product.slug} delay={(index % 3) * 60} className="h-full">
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-lg border border-dashed border-[#cbd8e3] bg-mist px-6 py-12 text-center">
              <p className="font-serif text-[20px] text-gunmetal">No products match your search.</p>
              <p className="mt-2 text-[13px] text-muted">
                Try a different keyword, or clear the filters to see all 17 products.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('all');
                  }}
                  className="rounded-md border border-yinmn/40 px-4 py-2 text-[12.5px] font-semibold text-yinmn transition-colors hover:bg-yinmn hover:text-white"
                >
                  Clear search &amp; filters
                </button>
                <Link
                  to="/quote"
                  className="rounded-md bg-yinmn px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-yinmn-dark"
                >
                  Request a custom item
                </Link>
              </div>
            </div>
          )}

          <div className="mt-12 rounded-lg border border-line bg-mist px-5 py-5 text-[12.5px] leading-relaxed text-muted sm:px-6">
            <span className="font-medium text-gunmetal">Need a product that is not listed?</span> We also print
            bottles, mugs, badges, diaries, pens, mouse pads, ID cards and lanyards. See all 30 printing services on
            the{' '}
            <Link to="/capabilities" className="font-medium text-yinmn hover:underline">
              Capabilities page
            </Link>{' '}
            or{' '}
            <Link to="/quote" className="font-medium text-yinmn hover:underline">
              send us your requirement
            </Link>
            .
          </div>
        </div>
      </section>
    </>
  );
}
