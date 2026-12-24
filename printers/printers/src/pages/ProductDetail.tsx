import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Accordion } from '../components/Accordion';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { FAQS } from '../data/content';
import { PRODUCTS, getProduct } from '../data/products';
import { useQuoteBag } from '../lib/bag';
import { ACCEPTED_ARTWORK, MAX_ARTWORK_FILES, MAX_ARTWORK_MB, cn, formatINR } from '../lib/format';
import { usePageMeta } from '../lib/meta';
import { showToast } from '../lib/toast';
import { btnPrimary, btnSecondary } from '../lib/ui';
import { NotFound } from './NotFound';

const MAX_QTY = 100000;

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = getProduct(slug ?? '');

  usePageMeta(
    product ? `${product.name} — ${product.categoryLabel} | Systemagic Printers` : 'Product not found — Systemagic Printers',
    product?.shortDescription,
  );

  const { artwork, addArtwork, removeArtwork, addItem } = useQuoteBag();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeImage, setActiveImage] = useState(0);
  const [colour, setColour] = useState('');
  const [size, setSize] = useState('');
  const [method, setMethod] = useState('');
  const [qty, setQty] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  // Reset selections when the product changes (for example via a related product link).
  const productSlug = product?.slug;
  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    setColour(product.colours[0]?.name ?? '');
    setSize(product.sizes[0] ?? '');
    setMethod(product.methods[0] ?? '');
    setQty(product.moq ?? 50);
    setLightboxOpen(false);
    setZoomed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSlug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const related = useMemo(() => {
    if (!product) return [];
    const sameCategory = PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug);
    const others = PRODUCTS.filter((p) => p.category !== product.category && p.slug !== product.slug);
    return [...sameCategory, ...others].slice(0, 3);
  }, [product]);

  if (!product) return <NotFound />;

  const verified = product.verifiedPricing && product.price != null && product.moq != null;
  const minimumQty = product.moq ?? 1;
  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const currentImage = gallery[Math.min(activeImage, gallery.length - 1)];
  const categoryCrumb = product.categoryLabel;

  const clampQty = (value: number) => {
    if (!Number.isFinite(value)) return minimumQty;
    return Math.min(MAX_QTY, Math.max(minimumQty, Math.floor(value)));
  };

  const handleAddToBag = () => {
    if (!verified || product.moq == null) return;
    const finalQty = clampQty(qty);
    addItem({
      slug: product.slug,
      qty: finalQty,
      colour: product.colours.length > 0 ? colour : undefined,
      size: product.sizes.length > 0 ? size : undefined,
      method: method || undefined,
    });
    showToast(`Added ${finalQty} × ${product.name} to your Quote Bag.`);
  };

  const goToQuote = () => {
    const finalQty = clampQty(qty);
    navigate(`/quote?product=${encodeURIComponent(product.slug)}&qty=${finalQty}`);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const { added, skipped } = addArtwork(Array.from(files));
    if (added > 0) showToast(`${added} artwork file${added === 1 ? '' : 's'} attached to your quote request.`);
    if (skipped.length > 0) showToast(`Skipped: ${skipped.join('; ')}`, 'error');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const specRows: { label: string; value: string }[] =
    product.specs.length > 0
      ? product.specs
      : [
          { label: 'Product', value: product.name },
          { label: 'Category', value: product.categoryLabel },
          {
            label: 'Branding options',
            value: `${product.methods.join(', ')} — confirmed on your quotation`,
          },
          {
            label: 'Sizes',
            value: product.sizes.length > 0 ? product.sizes.join(', ') : product.sizeNote ?? 'Confirmed on your quotation',
          },
          { label: 'MOQ', value: 'Confirmed on your quotation' },
          { label: 'Starting price', value: 'Price on request' },
        ];

  const productFaqs = [
    {
      q: `What is the minimum order quantity for ${product.name}?`,
      a: verified
        ? `The published MOQ for ${product.name} is ${product.moq} pieces${product.moqNote ? ` (${product.moqNote})` : ''}. You can add MOQ units to your Quote Bag and change the quantity there.`
        : `The MOQ for ${product.name} is confirmed on your written quotation. Add the item to a quote request with your indicative quantity and our sales desk will confirm the minimum with your pricing.`,
    },
    {
      q: `Can ${product.name} be branded with our logo?`,
      a: `Yes. Supported branding options shown for this product: ${product.methods.join(', ')}. Our prepress team shares a digital mockup with logo placement and Pantone colour references before production.`,
    },
    { q: 'Can I upload my own artwork?', a: FAQS[2].a },
    { q: 'How long does production take?', a: FAQS[5].a },
    { q: 'How is pricing calculated?', a: FAQS[4].a },
  ];

  const currentColour = product.colours.find((c) => c.name === colour);

  return (
    <>
      <div className="bg-white pb-24 lg:pb-0">
        <div className="container-page pt-5 sm:pt-7">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-[11.5px] text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="transition-colors hover:text-yinmn">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted/50">
                /
              </li>
              <li>
                <Link to="/catalogue" className="transition-colors hover:text-yinmn">
                  Catalogue
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted/50">
                /
              </li>
              <li>
                <Link
                  to={`/catalogue?category=${product.category}`}
                  className="transition-colors hover:text-yinmn"
                >
                  {categoryCrumb}
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted/50">
                /
              </li>
              <li className="text-gunmetal/80">{product.name}</li>
            </ol>
          </nav>

          <div className="mt-5 grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
            {/* ---------- GALLERY ---------- */}
            <div>
              <div className="group relative overflow-hidden rounded-lg border border-line bg-cream">
                <button
                  type="button"
                  onClick={() => {
                    setLightboxOpen(true);
                    setZoomed(false);
                  }}
                  className="block aspect-square w-full cursor-zoom-in overflow-hidden"
                  aria-label={`Open larger image of ${product.name}`}
                >
                  <img
                    key={currentImage}
                    src={currentImage}
                    alt={`${product.name} — image ${activeImage + 1} of ${gallery.length}`}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>
                <span className="pointer-events-none absolute bottom-3 right-3 rounded bg-white/90 px-2.5 py-1 text-[10.5px] font-medium text-gunmetal shadow-sm">
                  Click image to zoom
                </span>
              </div>

              {gallery.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {gallery.map((image, index) => (
                    <button
                      key={image + index}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`Show image ${index + 1} of ${product.name}`}
                      aria-current={index === activeImage}
                      className={cn(
                        'overflow-hidden rounded-md border bg-cream transition-colors',
                        index === activeImage
                          ? 'border-yinmn ring-1 ring-yinmn'
                          : 'border-line hover:border-powder',
                      )}
                    >
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        className="aspect-square h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ---------- INFO ---------- */}
            <div>
              <Link
                to={`/catalogue?category=${product.category}`}
                className="text-[10px] font-semibold uppercase tracking-[0.16em] text-yinmn transition-colors hover:text-yinmn-dark"
              >
                {product.categoryLabel}
              </Link>
              <h1 className="mt-2 font-serif text-[30px] leading-[1.1] text-gunmetal sm:text-[38px]">
                {product.name}
              </h1>
              {product.alias && <p className="mt-1 text-[12px] text-muted">Also known as: {product.alias}</p>}
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-gunmetal/75">{product.shortDescription}</p>

              {/* Price */}
              <div className="mt-5 rounded-lg border border-line bg-mist px-4 py-4 sm:px-5">
                {verified ? (
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="flex items-baseline gap-1.5">
                        <span className="text-[28px] font-semibold leading-none text-gunmetal">
                          {formatINR(product.price!)}
                        </span>
                        <span className="text-[12px] text-muted">/ pc (indicative)</span>
                      </p>
                      <p className="mt-1.5 text-[11px] text-muted">
                        Starting price per piece · exclusive of GST · final price confirmed in your quotation
                      </p>
                    </div>
                    <span className="rounded bg-white px-2.5 py-1.5 text-[11px] font-semibold text-yinmn shadow-[0_1px_4px_rgba(41,50,65,0.08)]">
                      MOQ {product.moq} pcs{product.moqNote ? ' *' : ''}
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-[20px] font-semibold leading-none text-gunmetal">Price on request</p>
                      <p className="mt-1.5 text-[11px] text-muted">
                        Quoted after we review your specification, quantity and artwork
                      </p>
                    </div>
                    <span className="rounded bg-white px-2.5 py-1.5 text-[11px] font-semibold text-yinmn shadow-[0_1px_4px_rgba(41,50,65,0.08)]">
                      MOQ on request
                    </span>
                  </div>
                )}
                {verified && product.moqNote && (
                  <p className="mt-2 text-[10.5px] text-muted">* MOQ {product.moqNote}.</p>
                )}
              </div>

              {/* Options */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {product.colours.length > 0 && (
                  <div>
                    <label htmlFor="pdp-colour" className="mb-1.5 block text-[12px] font-medium text-gunmetal">
                      Colour option
                    </label>
                    <div className="flex items-center gap-2">
                      {currentColour && (
                        <span
                          aria-hidden="true"
                          className="h-8 w-8 shrink-0 rounded-full border border-line"
                          style={{ backgroundColor: currentColour.hex }}
                        />
                      )}
                      <select
                        id="pdp-colour"
                        value={colour}
                        onChange={(event) => setColour(event.target.value)}
                        className="w-full rounded-md border border-line bg-white px-3 py-2.5 text-[13px] text-gunmetal focus:border-yinmn focus:outline-none"
                      >
                        {product.colours.map((option) => (
                          <option key={option.name} value={option.name}>
                            {option.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    {product.colourNote && <p className="mt-1.5 text-[10.5px] leading-relaxed text-muted">{product.colourNote}</p>}
                  </div>
                )}

                {product.sizes.length > 0 ? (
                  <div>
                    <label htmlFor="pdp-size" className="mb-1.5 block text-[12px] font-medium text-gunmetal">
                      Size option
                    </label>
                    <select
                      id="pdp-size"
                      value={size}
                      onChange={(event) => setSize(event.target.value)}
                      className="w-full rounded-md border border-line bg-white px-3 py-2.5 text-[13px] text-gunmetal focus:border-yinmn focus:outline-none"
                    >
                      {product.sizes.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {product.sizeNote && <p className="mt-1.5 text-[10.5px] leading-relaxed text-muted">{product.sizeNote}</p>}
                  </div>
                ) : (
                  product.sizeNote && (
                    <div>
                      <p className="mb-1.5 text-[12px] font-medium text-gunmetal">Size / capacity</p>
                      <p className="rounded-md border border-line bg-white px-3 py-2.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                        {product.sizeNote}
                      </p>
                    </div>
                  )
                )}

                <div className={product.colours.length === 0 ? 'sm:col-span-2' : ''}>
                  <label htmlFor="pdp-method" className="mb-1.5 block text-[12px] font-medium text-gunmetal">
                    Printing / branding method
                  </label>
                  <select
                    id="pdp-method"
                    value={method}
                    onChange={(event) => setMethod(event.target.value)}
                    className="w-full rounded-md border border-line bg-white px-3 py-2.5 text-[13px] text-gunmetal focus:border-yinmn focus:outline-none"
                  >
                    {product.methods.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-[10.5px] leading-relaxed text-muted">
                    {product.methodsNote ?? 'Final printing method is confirmed with your digital proof.'}
                  </p>
                </div>

                {product.colours.length === 0 && product.colourNote && (
                  <div className="sm:col-span-2">
                    <p className="mb-1.5 text-[12px] font-medium text-gunmetal">Colour option</p>
                    <p className="rounded-md border border-line bg-white px-3 py-2.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                      {product.colourNote}
                    </p>
                  </div>
                )}
              </div>

              {/* Quantity */}
              <div className="mt-5">
                <label htmlFor="pdp-qty" className="mb-1.5 block text-[12px] font-medium text-gunmetal">
                  {verified ? `Quantity (minimum ${product.moq} pcs)` : 'Indicative quantity'}
                </label>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-stretch overflow-hidden rounded-md border border-line">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQty((value) => clampQty((Number(value) || minimumQty) - 1))}
                      className="w-10 bg-mist text-[18px] leading-none text-gunmetal transition-colors hover:bg-[#e6eff6]"
                    >
                      −
                    </button>
                    <input
                      id="pdp-qty"
                      type="number"
                      inputMode="numeric"
                      min={minimumQty}
                      max={MAX_QTY}
                      value={qty}
                      onChange={(event) => {
                        const parsed = Number(event.target.value);
                        setQty(Number.isFinite(parsed) ? parsed : minimumQty);
                      }}
                      onBlur={() => setQty((value) => clampQty(Number(value)))}
                      className="w-20 border-x border-line bg-white px-2 py-2.5 text-center text-[13px] font-semibold text-gunmetal focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQty((value) => clampQty((Number(value) || minimumQty) + Math.max(1, product.moq ?? 1)))}
                      className="w-10 bg-mist text-[18px] leading-none text-gunmetal transition-colors hover:bg-[#e6eff6]"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-[11px] text-muted">
                    {verified
                      ? `MOQ ${product.moq} pcs · price per piece`
                      : 'MOQ and pricing confirmed on your quotation'}
                  </span>
                </div>
              </div>

              {/* Artwork upload */}
              <div className="mt-5">
                <p className="mb-1.5 text-[12px] font-medium text-gunmetal">Logo / artwork upload (optional)</p>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    ref={fileInputRef}
                    id="pdp-artwork"
                    type="file"
                    multiple
                    accept={ACCEPTED_ARTWORK}
                    onChange={(event) => handleFiles(event.target.files)}
                    className="sr-only"
                  />
                  <label
                    htmlFor="pdp-artwork"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-line bg-white px-3.5 py-2.5 text-[12.5px] font-medium text-gunmetal transition-colors hover:border-yinmn hover:text-yinmn"
                  >
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4 text-yinmn">
                      <path d="M10 13.5V4.5m0 0L6.6 7.9M10 4.5l3.4 3.4M4 15.5h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Choose artwork files
                  </label>
                  <span className="text-[10.5px] leading-relaxed text-muted">
                    AI, CDR, EPS, PDF, SVG, PNG, JPG · up to {MAX_ARTWORK_FILES} files · {MAX_ARTWORK_MB} MB each
                  </span>
                </div>
                {artwork.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {artwork.map((file, index) => (
                      <li
                        key={`${file.name}-${file.size}-${index}`}
                        className="flex items-center justify-between gap-3 rounded-md border border-line bg-mist px-3 py-2 text-[11.5px]"
                      >
                        <span className="min-w-0 truncate text-gunmetal/85">
                          {file.name}{' '}
                          <span className="text-muted">({Math.max(1, Math.round(file.size / 1024))} KB)</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArtwork(index)}
                          className="shrink-0 font-medium text-yinmn transition-colors hover:text-sienna"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-1.5 text-[10.5px] leading-relaxed text-muted">
                  Files stay attached in this browser tab until you submit your quote request. You can also share
                  artwork later on WhatsApp or email.
                </p>
              </div>

              {/* Buttons */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {verified ? (
                  <>
                    <button type="button" onClick={handleAddToBag} className={cn(btnPrimary, 'flex-1')}>
                      Add to Quote Bag
                    </button>
                    <button type="button" onClick={goToQuote} className={cn(btnSecondary, 'flex-1')}>
                      Request Custom Quote
                    </button>
                  </>
                ) : (
                  <button type="button" onClick={goToQuote} className={cn(btnPrimary, 'flex-1')}>
                    Request Custom Quote
                  </button>
                )}
              </div>
              {!verified && (
                <p className="mt-2.5 text-[11px] leading-relaxed text-muted">
                  This item is quoted after specification review. Add your indicative quantity and requirements on
                  the next step; our sales desk confirms MOQ, pricing and fabric options.
                </p>
              )}

              <ul className="mt-5 grid gap-1.5 border-t border-line pt-4 text-[11.5px] text-muted sm:grid-cols-2">
                <li>✓ Pantone true-colour matching</li>
                <li>✓ Digital mockup in 24–48 hours</li>
                <li>✓ 100% B2B GST invoice</li>
                <li>✓ Delivery across Pune, PCMC &amp; India</li>
              </ul>
            </div>
          </div>

          {/* ---------- DETAIL SECTIONS ---------- */}
          <div className="mt-14 space-y-12 border-t border-line pt-12 sm:mt-16">
            <section className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-12">
              <h2 className="font-serif text-[24px] text-gunmetal">Product Description</h2>
              <div className="max-w-3xl space-y-3 text-[13.5px] leading-relaxed text-gunmetal/80">
                <p>{product.description}</p>
                <p className="text-[12.5px] text-muted">
                  Every batch is checked before dispatch for fabric, stitch, shade and print quality. Digital
                  mockups are shared for your sign-off before production begins.
                </p>
              </div>
            </section>

            <section className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-12">
              <h2 className="font-serif text-[24px] text-gunmetal">Specifications</h2>
              <div>
                <div className="overflow-hidden rounded-lg border border-line">
                  <table className="w-full text-left text-[12.5px]">
                    <tbody className="divide-y divide-line">
                      {specRows.map((row) => (
                        <tr key={row.label} className="align-top">
                          <th scope="row" className="w-[38%] bg-mist px-4 py-3 font-medium text-gunmetal sm:w-[30%]">
                            {row.label}
                          </th>
                          <td className="px-4 py-3 leading-relaxed text-gunmetal/80">{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {!verified && (
                  <p className="mt-2.5 text-[11.5px] leading-relaxed text-muted">
                    Detailed specifications for this product (fabric options, GSM, colours and branding) are
                    confirmed with your quotation. Request a quote to receive the full specification sheet.
                  </p>
                )}
              </div>
            </section>

            <section className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-12">
              <h2 className="font-serif text-[24px] text-gunmetal">Customisation Options</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-line p-4">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-yinmn">Branding methods</h3>
                  <ul className="mt-2.5 space-y-1.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                    {product.methods.map((m) => (
                      <li key={m}>· {m}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-line p-4">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-yinmn">Colours</h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                    {product.colours.length > 0
                      ? product.colours.map((c) => c.name).join(', ')
                      : product.colourNote ?? 'Colour options confirmed on your quotation.'}
                  </p>
                  {product.colours.length > 0 && product.colourNote && (
                    <p className="mt-2 text-[11px] leading-relaxed text-muted">{product.colourNote}</p>
                  )}
                </div>
                <div className="rounded-lg border border-line p-4">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-yinmn">Sizes</h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                    {product.sizes.length > 0 ? product.sizes.join(', ') : product.sizeNote ?? 'Confirmed on your quotation.'}
                  </p>
                  {product.sizes.length > 0 && product.sizeNote && (
                    <p className="mt-2 text-[11px] leading-relaxed text-muted">{product.sizeNote}</p>
                  )}
                </div>
                <div className="rounded-lg border border-line p-4">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-yinmn">Artwork guidelines</h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                    Send vector artwork (AI, CDR, EPS, PDF, SVG) or high-resolution images (PNG, JPG). Share
                    Pantone references for brand colours. Digital mockups are prepared in 24–48 hours.
                  </p>
                </div>
              </div>
            </section>

            <section className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-12">
              <h2 className="font-serif text-[24px] text-gunmetal">Ordering Information</h2>
              <ul className="max-w-3xl space-y-2.5 text-[13px] leading-relaxed text-gunmetal/80">
                <li>
                  <span className="font-medium text-gunmetal">Minimum order quantity:</span>{' '}
                  {verified
                    ? `${product.moq} pieces${product.moqNote ? ` (${product.moqNote})` : ''}.`
                    : 'Confirmed on your written quotation.'}
                </li>
                <li>
                  <span className="font-medium text-gunmetal">Indicative pricing:</span>{' '}
                  {verified
                    ? `${formatINR(product.price!)} per piece (indicative), exclusive of GST. The final price is confirmed in your quotation, which is valid for 15 days.`
                    : 'Price on request. The final price is confirmed in your written quotation, which is valid for 15 days.'}
                </li>
                <li>
                  <span className="font-medium text-gunmetal">Digital proof:</span> a digital mockup with placement
                  and Pantone colour references is shared in 24–48 hours. Production starts after your written
                  sign-off.
                </li>
                <li>
                  <span className="font-medium text-gunmetal">Production time:</span> standard turnaround is 5–7
                  business days after proof confirmation. Rush batches in 46–72 hours are subject to production
                  capacity verification and rush charges.
                </li>
                <li>
                  <span className="font-medium text-gunmetal">Delivery:</span> doorstep commercial delivery across
                  Pune and PCMC, and shipping across India. Delivery location and freight are confirmed in your
                  quotation.
                </li>
                <li>
                  <span className="font-medium text-gunmetal">Invoicing:</span> 100% B2B GST tax invoice with HSN
                  code for input tax credit.
                </li>
              </ul>
            </section>

            <section className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-12">
              <h2 className="font-serif text-[24px] text-gunmetal">FAQs</h2>
              <div className="max-w-3xl">
                <Accordion items={productFaqs} />
              </div>
            </section>
          </div>

          {/* ---------- RELATED ---------- */}
          <section className="mt-14 border-t border-line pt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-serif text-[26px] text-gunmetal">Related Products</h2>
              <Link to="/catalogue" className="text-[12.5px] font-semibold text-yinmn transition-colors hover:text-yinmn-dark">
                View full catalogue →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
              {related.map((item) => (
                <Reveal key={item.slug} className="h-full">
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* ---------- MOBILE STICKY CTA ---------- */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="leading-tight">
            {verified ? (
              <>
                <span className="block text-[16px] font-semibold text-gunmetal">{formatINR(product.price!)}</span>
                <span className="text-[10.5px] text-muted">/ pc (indicative) · MOQ {product.moq}</span>
              </>
            ) : (
              <>
                <span className="block text-[13px] font-semibold text-gunmetal">Price on request</span>
                <span className="text-[10.5px] text-muted">MOQ confirmed on quote</span>
              </>
            )}
          </div>
          {verified ? (
            <button
              type="button"
              onClick={handleAddToBag}
              className="inline-flex flex-1 max-w-[220px] items-center justify-center rounded-md bg-yinmn px-4 py-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-yinmn-dark"
            >
              + Add MOQ to Bag
            </button>
          ) : (
            <button
              type="button"
              onClick={goToQuote}
              className="inline-flex flex-1 max-w-[220px] items-center justify-center rounded-md bg-yinmn px-4 py-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-yinmn-dark"
            >
              Request Custom Quote
            </button>
          )}
        </div>
      </div>

      {/* ---------- LIGHTBOX ---------- */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} image viewer`}
          className="fixed inset-0 z-[90] flex flex-col bg-gunmetal/95"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="flex items-center justify-between gap-3 px-5 py-4 text-white sm:px-8">
            <span className="text-[11.5px] text-white/70">
              {zoomed ? 'Click the image to zoom out · Esc to close' : 'Click the image to zoom in · Esc to close'}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="rounded-md border border-white/30 px-3 py-1.5 text-[12px] font-medium transition-colors hover:bg-white/10"
            >
              Close ✕
            </button>
          </div>
          <div
            className="flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={currentImage}
              alt={`${product.name} enlarged view`}
              onClick={() => setZoomed((value) => !value)}
              className={cn(
                'rounded-md object-contain shadow-2xl transition-transform duration-300',
                zoomed ? 'max-w-none scale-[1.7] cursor-zoom-out' : 'max-h-[78vh] max-w-full cursor-zoom-in',
              )}
            />
          </div>
        </div>
      )}
    </>
  );
}
