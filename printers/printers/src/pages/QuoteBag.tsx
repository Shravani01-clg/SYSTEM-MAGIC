import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { useQuoteBag } from '../lib/bag';
import { formatINR } from '../lib/format';
import { usePageMeta } from '../lib/meta';
import { showToast } from '../lib/toast';
import { btnPrimary, btnSecondary } from '../lib/ui';

export function QuoteBag() {
  usePageMeta(
    'Quote Bag — Bulk Order Enquiry | Systemagic Printers',
    'Review the products in your Quote Bag, change quantities and send a final quotation request to Systemagic Printers, Pune.',
  );

  const { items, count, subtotal, updateQty, removeItem, clearBag } = useQuoteBag();

  return (
    <>
      <PageHero
        eyebrow="Bulk order enquiry"
        title="Quote Bag"
        intro="Review the products you have selected. Prices shown are indicative starting prices from the Systemagic workbook, not a confirmed quotation. Request a final quote to confirm pricing, MOQ and delivery."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Quote Bag' }]}
      />

      <section className="bg-white">
        <div className="container-page py-10 sm:py-12">
          {items.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-lg border border-dashed border-[#cbd8e3] bg-mist px-6 py-12 text-center">
              <h2 className="font-serif text-[24px] text-gunmetal">Your Quote Bag is empty.</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Add products at their MOQ from the catalogue. For products marked “Price on request”, use
                “Request Quote” on the product card instead.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link to="/catalogue" className={btnPrimary}>
                  Browse the catalogue
                </Link>
                <Link to="/quote" className={btnSecondary}>
                  Send a general enquiry
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:gap-10">
              {/* Lines */}
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-serif text-[24px] text-gunmetal">
                    {items.length} product{items.length === 1 ? '' : 's'} · {count} unit{count === 1 ? '' : 's'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      clearBag();
                      showToast('Quote Bag cleared.', 'info');
                    }}
                    className="text-[12px] font-medium text-muted transition-colors hover:text-sienna"
                  >
                    Clear bag
                  </button>
                </div>

                <ul className="space-y-4">
                  {items.map((item) => {
                    const minimum = item.product.moq ?? 1;
                    const variants = [item.colour, item.size, item.method].filter(Boolean);
                    return (
                      <li key={item.key} className="rounded-lg border border-line bg-white p-4 sm:p-5">
                        <div className="flex gap-4">
                          <Link
                            to={`/catalogue/${item.product.slug}`}
                            className="block h-20 w-20 shrink-0 overflow-hidden rounded-md border border-line bg-cream sm:h-24 sm:w-24"
                          >
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="h-full w-full object-cover"
                            />
                          </Link>

                          <div className="min-w-0 flex-1">
                            <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                              {item.product.cardLabel}
                            </p>
                            <Link
                              to={`/catalogue/${item.product.slug}`}
                              className="mt-1 block font-serif text-[18px] leading-snug text-gunmetal transition-colors hover:text-yinmn sm:text-[20px]"
                            >
                              {item.product.name}
                            </Link>
                            {variants.length > 0 && (
                              <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                                {variants.join(' · ')}
                              </p>
                            )}
                            <p className="mt-1 text-[11.5px] text-muted">
                              MOQ {item.product.moq} pcs
                              {item.product.moqNote ? ` (${item.product.moqNote})` : ''}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
                              <div className="inline-flex items-stretch overflow-hidden rounded-md border border-line">
                                <button
                                  type="button"
                                  aria-label={`Decrease quantity for ${item.product.name}`}
                                  onClick={() => updateQty(item.key, item.qty - 1)}
                                  className="w-9 bg-mist text-[17px] leading-none text-gunmetal transition-colors hover:bg-[#e6eff6]"
                                >
                                  −
                                </button>
                                <input
                                  type="number"
                                  inputMode="numeric"
                                  aria-label={`Quantity for ${item.product.name}`}
                                  min={minimum}
                                  max={100000}
                                  value={item.qty}
                                  onChange={(event) => updateQty(item.key, Number(event.target.value))}
                                  className="w-16 border-x border-line bg-white px-1 py-2 text-center text-[12.5px] font-semibold text-gunmetal focus:outline-none"
                                />
                                <button
                                  type="button"
                                  aria-label={`Increase quantity for ${item.product.name}`}
                                  onClick={() => updateQty(item.key, item.qty + 1)}
                                  className="w-9 bg-mist text-[17px] leading-none text-gunmetal transition-colors hover:bg-[#e6eff6]"
                                >
                                  +
                                </button>
                              </div>

                              <div className="text-[12.5px] leading-tight">
                                {item.product.price != null ? (
                                  <>
                                    <span className="text-gunmetal/80">
                                      {formatINR(item.product.price)} / pc <span className="text-muted">(indicative)</span>
                                    </span>
                                    <span className="ml-2 font-semibold text-gunmetal">
                                      = {formatINR(item.lineTotal ?? 0)}
                                    </span>
                                  </>
                                ) : (
                                  <span className="text-muted">Price on request</span>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  removeItem(item.key);
                                  showToast(`Removed ${item.product.name} from your Quote Bag.`, 'info');
                                }}
                                className="ml-auto text-[11.5px] font-medium text-muted transition-colors hover:text-sienna"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-5 text-[12px] leading-relaxed text-muted">
                  Quantities cannot go below the verified MOQ. MOQ values marked “subject to verification” are
                  checked by our sales desk before the quotation is issued.
                </p>
              </div>

              {/* Summary */}
              <aside className="lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-lg border border-line bg-mist p-5">
                  <h2 className="font-serif text-[22px] text-gunmetal">Indicative summary</h2>
                  <dl className="mt-4 space-y-2.5 text-[13px]">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-muted">Total units</dt>
                      <dd className="font-medium text-gunmetal">{count}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-[#d3dfe9] pt-3">
                      <dt className="text-muted">Indicative subtotal</dt>
                      <dd className="text-[18px] font-semibold text-gunmetal">{formatINR(subtotal)}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
                    Indicative only. Prices are starting prices per piece and exclude GST and delivery. Your final
                    quotation confirms pricing, MOQ, artwork proof, production time and delivery.
                  </p>
                  <Link to="/quote" className={`${btnPrimary} mt-5 w-full`}>
                    Request Final Quote
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    to="/catalogue"
                    className="mt-3 block text-center text-[12.5px] font-medium text-yinmn transition-colors hover:text-yinmn-dark"
                  >
                    Continue browsing catalogue
                  </Link>
                </div>
                <div className="mt-4 rounded-lg border border-line p-4 text-[11.5px] leading-relaxed text-muted">
                  Need help with artwork or specifications? Call our Pune sales desk at{' '}
                  <a href="tel:+919822121283" className="font-medium text-yinmn hover:underline">
                    +91-9822121283
                  </a>
                  .
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
