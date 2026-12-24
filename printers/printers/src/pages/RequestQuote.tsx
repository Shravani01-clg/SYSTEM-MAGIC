import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { COMPANY } from '../data/content';
import { getProduct } from '../data/products';
import { useQuoteBag } from '../lib/bag';
import { ACCEPTED_ARTWORK, MAX_ARTWORK_FILES, MAX_ARTWORK_MB, cn, formatINR } from '../lib/format';
import { usePageMeta } from '../lib/meta';
import { showToast } from '../lib/toast';
import { btnPrimary, btnSecondary, inputClass, labelClass } from '../lib/ui';

const PRINTING_METHODS = [
  'Recommend the best method for my order',
  'Screen Printing',
  'DTG Printing',
  'DTF Printing',
  'Sublimation Printing',
  'Vinyl Printing',
  'Custom Embroidery',
];

const STEP_LABELS = ['Company details', 'Order & branding', 'Artwork & review'];

interface QuoteForm {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  gstin: string;
  deliveryLocation: string;
  requiredDate: string;
  printingMethod: string;
  brandingRequirements: string;
  additionalInstructions: string;
}

const INITIAL_FORM: QuoteForm = {
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  gstin: '',
  deliveryLocation: '',
  requiredDate: '',
  printingMethod: PRINTING_METHODS[0],
  brandingRequirements: '',
  additionalInstructions: '',
};

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}

function Field({ id, label, required, error, hint, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-sienna">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[11.5px] font-medium text-[#a43d2c]">
          {error}
        </p>
      )}
    </div>
  );
}

function fieldClass(error?: string) {
  return cn(inputClass, error && 'border-[#c98275] focus:border-[#a43d2c]');
}

interface SuccessState {
  reference: string;
  receivedAt: string;
}

export function RequestQuote() {
  usePageMeta(
    'Request a Custom Quote — B2B Bulk Printing | Systemagic Printers',
    'Send your product list, quantities, branding requirements and artwork to Systemagic Printers, Pune. Get a confirmed B2B quotation with digital mockup timeline.',
  );

  const [searchParams] = useSearchParams();
  const { items, subtotal, count, artwork, addArtwork, removeArtwork, clearBag, clearArtwork } = useQuoteBag();

  const productParam = searchParams.get('product');
  const serviceParam = searchParams.get('service');
  const qtyParam = Number(searchParams.get('qty'));
  const requestedProduct = productParam ? getProduct(productParam) : undefined;
  const requestedInBag = requestedProduct ? items.some((item) => item.slug === requestedProduct.slug) : false;
  const requestedItem = requestedProduct && !requestedInBag ? requestedProduct : undefined;

  const [requestedQty, setRequestedQty] = useState<number>(() => {
    if (Number.isFinite(qtyParam) && qtyParam > 0) return Math.floor(qtyParam);
    return requestedProduct?.moq ?? 50;
  });

  useEffect(() => {
    if (Number.isFinite(qtyParam) && qtyParam > 0) setRequestedQty(Math.floor(qtyParam));
    else setRequestedQty(requestedProduct?.moq ?? 50);
  }, [productParam, qtyParam, requestedProduct]);

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<QuoteForm>(() => ({
    ...INITIAL_FORM,
    additionalInstructions: serviceParam ? `Service required: ${serviceParam}. ` : '',
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [success, setSuccess] = useState<SuccessState | null>(null);

  const setField = (key: keyof QuoteForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const hasAnyItem = items.length > 0 || !!requestedItem;

  const totalUnits = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0) + (requestedItem ? Math.max(0, Math.floor(requestedQty || 0)) : 0),
    [items, requestedItem, requestedQty],
  );

  const validateStep = (stepToCheck: number): boolean => {
    const next: Record<string, string> = {};
    if (stepToCheck === 1) {
      if (form.companyName.trim().length < 2) next.companyName = 'Enter your company or organisation name.';
      if (form.contactName.trim().length < 2) next.contactName = 'Enter the contact person’s name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
        next.email = 'Enter a valid business email address.';
      }
      const digits = form.phone.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 13) {
        next.phone = 'Enter a 10-digit mobile number (with or without +91).';
      }
    }
    if (stepToCheck === 2) {
      if (form.deliveryLocation.trim().length < 2) next.deliveryLocation = 'Enter the delivery city or locality.';
      if (form.brandingRequirements.trim().length < 10) {
        next.brandingRequirements = 'Describe your logo and branding requirements (at least 10 characters).';
      }
      if (requestedItem && (!Number.isFinite(requestedQty) || Math.floor(requestedQty) < 1)) {
        next.requestedQty = 'Enter an indicative quantity of 1 or more.';
      }
      if (!hasAnyItem && form.additionalInstructions.trim().length < 15) {
        next.additionalInstructions =
          'Add products to your Quote Bag, or describe your requirement here (at least 15 characters).';
      }
      if (form.requiredDate) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const chosen = new Date(`${form.requiredDate}T00:00:00`);
        if (Number.isNaN(chosen.getTime()) || chosen < today) {
          next.requiredDate = 'Choose today or a future date, or leave this empty.';
        }
      }
      if (requestedItem && requestedQty > 100000) {
        next.requestedQty = 'Enter a quantity below 1,00,000 or contact our sales desk.';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (validateStep(step)) {
      setStep((current) => Math.min(3, current + 1));
      setSubmitError('');
    }
  };

  const goBack = () => {
    setErrors({});
    setSubmitError('');
    setStep((current) => Math.max(1, current - 1));
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    if (step < 3) {
      goNext();
      return;
    }
    void submitQuote();
  };

  const submitQuote = async () => {
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    setSubmitting(true);
    setSubmitError('');

    const itemsPayload = [
      ...items.map((item) => ({
        slug: item.slug,
        name: item.product.name,
        quantity: item.qty,
        colour: item.colour ?? null,
        size: item.size ?? null,
        method: item.method ?? null,
        indicativeUnitPriceINR: item.product.price,
        pricing: item.product.price != null ? 'indicative' : 'on_request',
      })),
      ...(requestedItem
        ? [
            {
              slug: requestedItem.slug,
              name: requestedItem.name,
              quantity: Math.floor(requestedQty),
              colour: null,
              size: null,
              method: null,
              indicativeUnitPriceINR: requestedItem.price,
              pricing: requestedItem.price != null ? 'indicative' : 'on_request',
            },
          ]
        : []),
    ];

    const payload = {
      company: {
        name: form.companyName.trim(),
        contactPerson: form.contactName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        gstin: form.gstin.trim() || null,
      },
      items: itemsPayload,
      brandingRequirements: form.brandingRequirements.trim(),
      printingMethod: form.printingMethod,
      deliveryLocation: form.deliveryLocation.trim(),
      requiredDeliveryDate: form.requiredDate || null,
      additionalInstructions: form.additionalInstructions.trim() || null,
      indicativeSubtotalINR: subtotal,
      currency: 'INR',
    };

    try {
      const body = new FormData();
      body.append('payload', JSON.stringify(payload));
      artwork.forEach((file) => body.append('artwork', file, file.name));

      const response = await fetch('/api/quotes', { method: 'POST', body });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; reference?: string; receivedAt?: string; error?: string }
        | null;

      if (!response.ok || !data?.ok || !data.reference) {
        throw new Error(data?.error || 'The quote desk could not receive your request right now.');
      }

      setSuccess({ reference: data.reference, receivedAt: data.receivedAt ?? new Date().toISOString() });
      clearBag();
      clearArtwork();
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      setSubmitError(
        message && !/fetch|network|load failed/i.test(message)
          ? message
          : `We could not send your request. Check your connection and try again, or call our sales desk at ${COMPANY.phoneMandai}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleArtworkFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const { added, skipped } = addArtwork(Array.from(files));
    if (added > 0) showToast(`${added} artwork file${added === 1 ? '' : 's'} attached.`);
    if (skipped.length > 0) showToast(`Skipped: ${skipped.join('; ')}`, 'error');
  };

  if (success) {
    return (
      <>
        <PageHero
          eyebrow="Request received"
          title="Your quote request is with our sales desk."
          intro="Our Pune team will review your specifications, artwork and quantities, then respond with a confirmed quotation. This is a quotation request — not a confirmed order."
          crumbs={[{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]}
        />
        <section className="bg-white">
          <div className="container-page py-10 sm:py-12">
            <div className="mx-auto max-w-2xl rounded-lg border border-line bg-mist p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-yinmn text-[18px] text-white">✓</span>
                <div>
                  <h2 className="font-serif text-[24px] text-gunmetal">Quote request received</h2>
                  <p className="mt-1 text-[12.5px] text-muted">
                    Received on{' '}
                    {new Date(success.receivedAt).toLocaleString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-md border border-line bg-white px-4 py-4">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">Your reference number</p>
                <p className="mt-1 font-mono text-[20px] font-semibold tracking-wide text-yinmn">{success.reference}</p>
                <p className="mt-1 text-[11.5px] text-muted">Keep this reference for calls, WhatsApp and email follow-up.</p>
              </div>

              <h3 className="mt-6 text-[13px] font-semibold text-gunmetal">What happens next</h3>
              <ul className="mt-2 space-y-2 text-[13px] leading-relaxed text-gunmetal/80">
                <li>1. Our sales desk checks your product list, quantities and artwork.</li>
                <li>2. We prepare a confirmed quotation with volume pricing, MOQ and a digital mockup timeline.</li>
                <li>3. After you confirm the quotation, we share the digital proof for sign-off before production.</li>
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/catalogue" className={btnPrimary}>
                  Back to catalogue
                </Link>
                <a
                  href={`${COMPANY.whatsapp}?text=${encodeURIComponent(`Hello Systemagic Printers, I submitted quote request ${success.reference}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnSecondary}
                >
                  WhatsApp the sales desk
                </a>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="B2B wholesale quote desk"
        title="Request a Custom Quote"
        intro="Three short steps: share your company details, confirm the order and branding requirements, then attach artwork and review. Indicative prices in your Quote Bag are not a confirmed quotation."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]}
      />

      <section className="bg-white">
        <div className="container-page py-10 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:gap-10">
            <form
              noValidate
              onSubmit={handleFormSubmit}
              className="rounded-lg border border-line bg-white p-5 sm:p-7"
              aria-label="Quote request form"
            >
              {/* Progress */}
              <ol className="grid grid-cols-3 gap-2 sm:gap-4">
                {STEP_LABELS.map((label, index) => {
                  const number = index + 1;
                  const state = number === step ? 'current' : number < step ? 'done' : 'todo';
                  return (
                    <li key={label} aria-current={state === 'current' ? 'step' : undefined}>
                      <div className="flex items-center gap-2 sm:gap-2.5">
                        <span
                          className={cn(
                            'grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-semibold',
                            state === 'current'
                              ? 'bg-yinmn text-white'
                              : state === 'done'
                                ? 'bg-yinmn/15 text-yinmn'
                                : 'border border-line bg-mist text-muted',
                          )}
                        >
                          {state === 'done' ? '✓' : number}
                        </span>
                        <span
                          className={cn(
                            'text-[11px] font-medium leading-tight sm:text-[12.5px]',
                            state === 'todo' ? 'text-muted' : 'text-gunmetal',
                          )}
                        >
                          {label}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-7 border-t border-line pt-6">
                {/* ---------- STEP 1 ---------- */}
                {step === 1 && (
                  <div>
                    <h2 className="font-serif text-[24px] text-gunmetal">Company details</h2>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                      We use these details only to prepare and share your quotation.
                    </p>
                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <Field id="companyName" label="Company / organisation name" required error={errors.companyName} className="sm:col-span-2">
                        <input
                          id="companyName"
                          name="companyName"
                          type="text"
                          autoComplete="organization"
                          value={form.companyName}
                          onChange={(event) => setField('companyName', event.target.value)}
                          className={fieldClass(errors.companyName)}
                          aria-invalid={!!errors.companyName}
                          aria-describedby={errors.companyName ? 'companyName-error' : undefined}
                          placeholder="e.g. Eneon Technologies Pvt. Ltd."
                        />
                      </Field>
                      <Field id="contactName" label="Contact person" required error={errors.contactName}>
                        <input
                          id="contactName"
                          name="contactName"
                          type="text"
                          autoComplete="name"
                          value={form.contactName}
                          onChange={(event) => setField('contactName', event.target.value)}
                          className={fieldClass(errors.contactName)}
                          aria-invalid={!!errors.contactName}
                          aria-describedby={errors.contactName ? 'contactName-error' : undefined}
                          placeholder="Full name"
                        />
                      </Field>
                      <Field id="phone" label="Phone / WhatsApp" required error={errors.phone} hint="10-digit mobile number, with or without +91.">
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(event) => setField('phone', event.target.value)}
                          className={fieldClass(errors.phone)}
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
                          placeholder="+91 98221 21283"
                        />
                      </Field>
                      <Field id="email" label="Business email" required error={errors.email}>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(event) => setField('email', event.target.value)}
                          className={fieldClass(errors.email)}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          placeholder="name@company.com"
                        />
                      </Field>
                      <Field id="gstin" label="GSTIN (optional)" hint="Add your GSTIN for a GST-compliant quotation.">
                        <input
                          id="gstin"
                          name="gstin"
                          type="text"
                          value={form.gstin}
                          onChange={(event) => setField('gstin', event.target.value)}
                          className={fieldClass()}
                          placeholder="27AABCS1234A1Z5"
                        />
                      </Field>
                    </div>
                  </div>
                )}

                {/* ---------- STEP 2 ---------- */}
                {step === 2 && (
                  <div>
                    <h2 className="font-serif text-[24px] text-gunmetal">Order &amp; branding requirements</h2>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                      Check the products, then tell us how you want them branded and where they should be delivered.
                    </p>

                    {/* Items */}
                    <div className="mt-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-[12px] font-semibold uppercase tracking-[0.13em] text-gunmetal">
                          Products in this request
                        </h3>
                        <Link to="/quote-bag" className="text-[12px] font-medium text-yinmn hover:underline">
                          Edit quantities in Quote Bag
                        </Link>
                      </div>

                      {items.length > 0 && (
                        <ul className="mt-3 divide-y divide-line rounded-lg border border-line">
                          {items.map((item) => (
                            <li key={item.key} className="flex items-center gap-3 px-3.5 py-3">
                              <img src={item.product.image} alt="" className="h-12 w-12 rounded object-cover" />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-[13px] font-medium text-gunmetal">{item.product.name}</p>
                                <p className="text-[11px] leading-relaxed text-muted">
                                  Qty {item.qty}
                                  {[item.colour, item.size, item.method].filter(Boolean).length > 0
                                    ? ` · ${[item.colour, item.size, item.method].filter(Boolean).join(' · ')}`
                                    : ''}
                                </p>
                              </div>
                              <div className="shrink-0 text-right text-[12px]">
                                {item.product.price != null ? (
                                  <>
                                    <span className="block text-muted">{formatINR(item.product.price)} / pc</span>
                                    <span className="font-semibold text-gunmetal">{formatINR(item.lineTotal ?? 0)}</span>
                                  </>
                                ) : (
                                  <span className="text-muted">On request</span>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}

                      {requestedItem && (
                        <div className="mt-3 rounded-lg border border-line bg-mist p-3.5">
                          <div className="flex flex-wrap items-center gap-3">
                            <img src={requestedItem.image} alt="" className="h-14 w-14 rounded object-cover" />
                            <div className="min-w-0 flex-1">
                              <p className="text-[13px] font-medium text-gunmetal">{requestedItem.name}</p>
                              <p className="text-[11px] leading-relaxed text-muted">
                                {requestedItem.verifiedPricing
                                  ? `Indicative ${formatINR(requestedItem.price!)} / pc · MOQ ${requestedItem.moq} pcs`
                                  : 'Price on request · MOQ confirmed on your quotation'}
                              </p>
                            </div>
                            <div className="w-full sm:w-auto">
                              <label htmlFor="requestedQty" className="mb-1 block text-[11px] font-medium text-gunmetal">
                                Indicative quantity *
                              </label>
                              <input
                                id="requestedQty"
                                type="number"
                                inputMode="numeric"
                                min={1}
                                max={100000}
                                value={Number.isFinite(requestedQty) ? requestedQty : ''}
                                onChange={(event) => {
                                  setRequestedQty(Number(event.target.value));
                                  if (errors.requestedQty) setErrors((prev) => ({ ...prev, requestedQty: '' }));
                                }}
                                className={cn(fieldClass(errors.requestedQty), 'w-full py-2 sm:w-28')}
                                aria-invalid={!!errors.requestedQty}
                                aria-describedby={errors.requestedQty ? 'requestedQty-error' : undefined}
                              />
                            </div>
                          </div>
                          {errors.requestedQty && (
                            <p id="requestedQty-error" role="alert" className="mt-1.5 text-[11.5px] font-medium text-[#a43d2c]">
                              {errors.requestedQty}
                            </p>
                          )}
                          <p className="mt-2 text-[11px] leading-relaxed text-muted">
                            {requestedItem.verifiedPricing
                              ? 'The quantity is editable. Final MOQ and price are confirmed in your quotation.'
                              : 'Minimum order quantity, fabric options and price for this product are confirmed in your quotation.'}
                          </p>
                        </div>
                      )}

                      {items.length === 0 && !requestedItem && (
                        <div className="mt-3 rounded-lg border border-dashed border-[#cbd8e3] bg-mist px-4 py-4 text-[12.5px] leading-relaxed text-muted">
                          Your Quote Bag is empty. You can still send a general enquiry by describing your
                          requirement in “Additional instructions” below, or{' '}
                          <Link to="/catalogue" className="font-medium text-yinmn hover:underline">
                            add products from the catalogue
                          </Link>
                          .
                        </div>
                      )}
                    </div>

                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <Field id="brandingRequirements" label="Custom branding requirements" required error={errors.brandingRequirements} className="sm:col-span-2" hint="Logo placement, number of print positions, Pantone references or brand guidelines.">
                        <textarea
                          id="brandingRequirements"
                          name="brandingRequirements"
                          rows={3}
                          value={form.brandingRequirements}
                          onChange={(event) => setField('brandingRequirements', event.target.value)}
                          className={fieldClass(errors.brandingRequirements)}
                          aria-invalid={!!errors.brandingRequirements}
                          aria-describedby={errors.brandingRequirements ? 'brandingRequirements-error' : 'brandingRequirements-hint'}
                          placeholder="e.g. Left chest embroidered logo in Pantone 541 C on all polos; large back print on hoodies."
                        />
                      </Field>

                      <Field id="printingMethod" label="Printing method">
                        <select
                          id="printingMethod"
                          name="printingMethod"
                          value={form.printingMethod}
                          onChange={(event) => setField('printingMethod', event.target.value)}
                          className={fieldClass()}
                        >
                          {PRINTING_METHODS.map((method) => (
                            <option key={method} value={method}>
                              {method}
                            </option>
                          ))}
                        </select>
                      </Field>

                      <Field id="deliveryLocation" label="Delivery location" required error={errors.deliveryLocation} hint="City, locality or full delivery address — e.g. Hinjewadi, Pune 411057.">
                        <input
                          id="deliveryLocation"
                          name="deliveryLocation"
                          type="text"
                          autoComplete="address-level2"
                          value={form.deliveryLocation}
                          onChange={(event) => setField('deliveryLocation', event.target.value)}
                          className={fieldClass(errors.deliveryLocation)}
                          aria-invalid={!!errors.deliveryLocation}
                          aria-describedby={errors.deliveryLocation ? 'deliveryLocation-error' : 'deliveryLocation-hint'}
                          placeholder="e.g. Wakad, Pune 411057"
                        />
                      </Field>

                      <Field id="requiredDate" label="Required delivery date (optional)" error={errors.requiredDate} hint="Subject to production capacity. Rush orders may carry a scheduling surcharge.">
                        <input
                          id="requiredDate"
                          name="requiredDate"
                          type="date"
                          value={form.requiredDate}
                          onChange={(event) => setField('requiredDate', event.target.value)}
                          className={fieldClass(errors.requiredDate)}
                          aria-invalid={!!errors.requiredDate}
                          aria-describedby={errors.requiredDate ? 'requiredDate-error' : 'requiredDate-hint'}
                        />
                      </Field>

                      <Field id="additionalInstructions" label="Additional instructions (optional)" error={errors.additionalInstructions} className="sm:col-span-2">
                        <textarea
                          id="additionalInstructions"
                          name="additionalInstructions"
                          rows={3}
                          value={form.additionalInstructions}
                          onChange={(event) => setField('additionalInstructions', event.target.value)}
                          className={fieldClass(errors.additionalInstructions)}
                          aria-invalid={!!errors.additionalInstructions}
                          aria-describedby={errors.additionalInstructions ? 'additionalInstructions-error' : undefined}
                          placeholder="Size split, packaging, multiple delivery addresses, deadlines, or any other requirement."
                        />
                      </Field>
                    </div>
                  </div>
                )}

                {/* ---------- STEP 3 ---------- */}
                {step === 3 && (
                  <div>
                    <h2 className="font-serif text-[24px] text-gunmetal">Artwork &amp; review</h2>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                      Attach logo or artwork files if you have them. You can also share them later with our sales
                      desk.
                    </p>

                    <div className="mt-5 rounded-lg border border-line bg-mist p-4">
                      <label htmlFor="quote-artwork" className="block text-[12px] font-medium text-gunmetal">
                        Logo / artwork upload (optional)
                      </label>
                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        <input
                          id="quote-artwork"
                          type="file"
                          multiple
                          accept={ACCEPTED_ARTWORK}
                          onChange={(event) => {
                            handleArtworkFiles(event.target.files);
                            event.target.value = '';
                          }}
                          className="block w-full cursor-pointer text-[12px] text-muted file:mr-3 file:cursor-pointer file:rounded-md file:border file:border-line file:bg-white file:px-3.5 file:py-2 file:text-[12px] file:font-medium file:text-gunmetal hover:file:border-yinmn hover:file:text-yinmn"
                        />
                      </div>
                      <p className="mt-2 text-[11px] leading-relaxed text-muted">
                        AI, CDR, EPS, PDF, SVG, PNG, JPG or ZIP · up to {MAX_ARTWORK_FILES} files · {MAX_ARTWORK_MB} MB
                        each. Stored privately and used only for your order.
                      </p>
                      {artwork.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                          {artwork.map((file, index) => (
                            <li
                              key={`${file.name}-${file.size}-${index}`}
                              className="flex items-center justify-between gap-3 rounded-md border border-line bg-white px-3 py-2 text-[11.5px]"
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
                    </div>

                    {/* Review */}
                    <div className="mt-7">
                      <h3 className="font-serif text-[20px] text-gunmetal">Review your request</h3>
                      <dl className="mt-3 divide-y divide-line rounded-lg border border-line text-[12.5px]">
                        {[
                          ['Company', form.companyName],
                          ['Contact person', form.contactName],
                          ['Email', form.email],
                          ['Phone / WhatsApp', form.phone],
                          ['GSTIN', form.gstin || 'Not provided'],
                          ['Delivery location', form.deliveryLocation],
                          ['Required delivery date', form.requiredDate || 'Not specified'],
                          ['Printing method', form.printingMethod],
                          ['Branding requirements', form.brandingRequirements],
                          ['Additional instructions', form.additionalInstructions || 'None'],
                          ['Artwork files', artwork.length > 0 ? artwork.map((f) => f.name).join(', ') : 'None attached yet'],
                        ].map(([label, value]) => (
                          <div key={label} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[170px_1fr] sm:gap-4">
                            <dt className="font-medium text-muted">{label}</dt>
                            <dd className="break-words text-gunmetal/85">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <p className="mt-4 text-[11.5px] leading-relaxed text-muted">
                      By submitting, you confirm these details are correct. This sends a quotation request to our
                      Pune sales desk; it does not place a confirmed order.
                    </p>

                    {submitError && (
                      <div role="alert" className="mt-4 rounded-md border border-[#e5b8ae] bg-[#fdf3f0] px-4 py-3 text-[12.5px] leading-relaxed text-[#8a3323]">
                        {submitError}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                {step > 1 ? (
                  <button type="button" onClick={goBack} className="inline-flex items-center gap-1.5 px-2 py-2 text-[12.5px] font-medium text-muted transition-colors hover:text-gunmetal" disabled={submitting}>
                    <span aria-hidden="true">←</span> Back
                  </button>
                ) : (
                  <span className="hidden sm:block" />
                )}

                {step < 3 ? (
                  <button type="submit" className={btnPrimary}>
                    {step === 1 ? 'Next: Order details' : 'Next: Artwork & review'}
                    <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <button type="submit" disabled={submitting} className={cn(btnPrimary, 'min-w-[190px]')}>
                    {submitting ? 'Submitting…' : 'Submit Quote Request'}
                  </button>
                )}
              </div>
            </form>

            {/* Summary aside */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-lg border border-line bg-mist p-5">
                <h2 className="font-serif text-[21px] text-gunmetal">Order summary</h2>
                {hasAnyItem ? (
                  <>
                    <ul className="mt-3 space-y-2.5 text-[12px]">
                      {items.map((item) => (
                        <li key={item.key} className="flex justify-between gap-3">
                          <span className="min-w-0 text-gunmetal/85">
                            {item.product.name} <span className="text-muted">× {item.qty}</span>
                          </span>
                          <span className="shrink-0 font-medium text-gunmetal">
                            {item.lineTotal != null ? formatINR(item.lineTotal) : 'On request'}
                          </span>
                        </li>
                      ))}
                      {requestedItem && (
                        <li className="flex justify-between gap-3">
                          <span className="min-w-0 text-gunmetal/85">
                            {requestedItem.name} <span className="text-muted">× {Math.max(0, Math.floor(requestedQty || 0))}</span>
                          </span>
                          <span className="shrink-0 font-medium text-gunmetal">
                            {requestedItem.price != null ? formatINR(requestedItem.price * Math.max(0, Math.floor(requestedQty || 0))) : 'On request'}
                          </span>
                        </li>
                      )}
                    </ul>
                    <div className="mt-4 flex items-center justify-between border-t border-[#d3dfe9] pt-3 text-[12px]">
                      <span className="text-muted">Total units</span>
                      <span className="font-medium text-gunmetal">{totalUnits}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[13px]">
                      <span className="text-muted">Indicative subtotal</span>
                      <span className="text-[17px] font-semibold text-gunmetal">{formatINR(subtotal)}</span>
                    </div>
                    <p className="mt-3 text-[11px] leading-relaxed text-muted">
                      Indicative only, exclusive of GST and delivery. Your final quotation confirms pricing, MOQ,
                      artwork proof and delivery.
                    </p>
                  </>
                ) : (
                  <p className="mt-2 text-[12px] leading-relaxed text-muted">
                    No products selected yet. Add products from the catalogue, or describe your requirement in
                    the form.
                  </p>
                )}
              </div>
              <div className="mt-4 rounded-lg border border-line p-4 text-[11.5px] leading-relaxed text-muted">
                Prefer to talk? Call our Pune sales desk at{' '}
                <a href={`tel:${COMPANY.phoneMandaiRaw}`} className="font-medium text-yinmn hover:underline">
                  {COMPANY.phoneMandai}
                </a>{' '}
                or{' '}
                <a
                  href={COMPANY.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-yinmn hover:underline"
                >
                  WhatsApp us
                </a>
                . {COMPANY.hours}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
