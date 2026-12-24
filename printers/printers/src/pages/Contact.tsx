import { useState, type FormEvent } from 'react';
import { PageHero } from '../components/PageHero';
import { COMPANY } from '../data/content';
import { cn } from '../lib/format';
import { usePageMeta } from '../lib/meta';
import { btnPrimary, inputClass, labelClass } from '../lib/ui';

interface ContactForm {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL: ContactForm = { name: '', company: '', email: '', phone: '', message: '' };

export function Contact() {
  usePageMeta(
    'Contact Us — Mandai & Wakad Offices, Pune | Systemagic Printers',
    'Contact Systemagic Printers Pvt. Ltd., Pune. Head office at Mandai, Shukrawar Peth and branch office at Wakad. Call +91-9822121283 or email smpsales09@gmail.com.',
  );

  const [form, setForm] = useState<ContactForm>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [reference, setReference] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const setField = (key: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Partial<Record<keyof ContactForm, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (form.phone.trim()) {
      const digits = form.phone.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 13) next.phone = 'Enter a 10-digit number (with or without +91).';
    }
    if (form.message.trim().length < 10) next.message = 'Write a short message (at least 10 characters).';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus('submitting');
    setErrorMessage('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          company: form.company.trim() || null,
          email: form.email.trim(),
          phone: form.phone.trim() || null,
          message: form.message.trim(),
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; reference?: string; error?: string }
        | null;
      if (!response.ok || !data?.ok || !data.reference) {
        throw new Error(data?.error || 'Message could not be sent.');
      }
      setReference(data.reference);
      setStatus('done');
      setForm(INITIAL);
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      setStatus('error');
      setErrorMessage(
        message && !/fetch|network|load failed/i.test(message)
          ? message
          : `We could not send your message. Call ${COMPANY.phoneMandai} or email ${COMPANY.email}.`,
      );
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Direct factory consultation"
        title="Contact Systemagic Printers"
        intro="Need wholesale customized printing, corporate apparel, promotional umbrellas or bulk merchandising in Pune? Reach our commercial sales desks directly."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="bg-white">
        <div className="container-page grid gap-10 py-12 sm:py-14 lg:grid-cols-[1fr_1fr] lg:gap-14">
          {/* Office details */}
          <div>
            <h2 className="font-serif text-[26px] text-gunmetal">Our Pune offices</h2>
            <div className="mt-5 space-y-5">
              {COMPANY.offices.map((office) => (
                <div key={office.name} className="rounded-lg border border-line p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-yinmn">{office.role}</p>
                    <span className="text-[11px] text-muted">Pin {office.pin}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-[22px] text-gunmetal">{office.name}</h3>
                  <address className="mt-2 text-[13px] not-italic leading-relaxed text-gunmetal/80">
                    {office.address}
                  </address>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px]">
                    <a href={`tel:${office.phoneRaw}`} className="font-medium text-yinmn hover:underline">
                      {office.phone}
                    </a>
                    <a
                      href={`https://wa.me/${office.phoneRaw.replace('+', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-yinmn hover:underline"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${office.address} Systemagic Printers`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-yinmn hover:underline"
                    >
                      Directions
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-lg border border-line bg-mist p-5 text-[12.5px] leading-relaxed text-gunmetal/80">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gunmetal">
                Commercial desk hours
              </h3>
              <p className="mt-2">Monday – Saturday: 10:00 AM – 7:30 PM</p>
              <p>Sunday: Closed</p>
              <p className="mt-2">
                <span className="text-muted">Email: </span>
                <a href={`mailto:${COMPANY.email}`} className="font-medium text-yinmn hover:underline">
                  {COMPANY.email}
                </a>
              </p>
              <p>
                <span className="text-muted">Invoicing: </span>
                100% GST tax compliant · B2B invoices with HSN codes
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2 className="font-serif text-[26px] text-gunmetal">Send us a message</h2>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
              For product quotes with quantities and artwork, the{' '}
              <a href="/quote" className="font-medium text-yinmn hover:underline">
                custom quotation form
              </a>{' '}
              is the fastest route. Use this form for general enquiries.
            </p>

            {status === 'done' ? (
              <div className="mt-6 rounded-lg border border-line bg-mist p-6" role="status">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-yinmn text-white">✓</span>
                  <div>
                    <h3 className="font-serif text-[22px] text-gunmetal">Message received</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">
                      Thank you. Our Pune sales desk will get back to you. Your message reference is{' '}
                      <span className="font-mono font-semibold text-yinmn">{reference}</span>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setReference('');
                  }}
                  className="mt-5 rounded-md border border-yinmn/40 px-4 py-2 text-[12.5px] font-semibold text-yinmn transition-colors hover:bg-yinmn hover:text-white"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="mt-5 space-y-4 rounded-lg border border-line p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Name <span className="text-sienna">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) => setField('name', event.target.value)}
                      className={cn(inputClass, errors.name && 'border-[#c98275]')}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-[11.5px] font-medium text-[#a43d2c]">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-company" className={labelClass}>
                      Company (optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(event) => setField('company', event.target.value)}
                      className={inputClass}
                      placeholder="Company name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email <span className="text-sienna">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) => setField('email', event.target.value)}
                      className={cn(inputClass, errors.email && 'border-[#c98275]')}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="name@company.com"
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-[11.5px] font-medium text-[#a43d2c]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className={labelClass}>
                      Phone (optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(event) => setField('phone', event.target.value)}
                      className={cn(inputClass, errors.phone && 'border-[#c98275]')}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      placeholder="+91 98221 21283"
                    />
                    {errors.phone && (
                      <p id="contact-phone-error" role="alert" className="mt-1.5 text-[11.5px] font-medium text-[#a43d2c]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    Message <span className="text-sienna">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(event) => setField('message', event.target.value)}
                    className={cn(inputClass, errors.message && 'border-[#c98275]')}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell us what you need — products, quantity, delivery location."
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-[11.5px] font-medium text-[#a43d2c]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <div role="alert" className="rounded-md border border-[#e5b8ae] bg-[#fdf3f0] px-4 py-3 text-[12.5px] leading-relaxed text-[#8a3323]">
                    {errorMessage}
                  </div>
                )}

                <button type="submit" disabled={status === 'submitting'} className={cn(btnPrimary, 'w-full sm:w-auto')}>
                  {status === 'submitting' ? 'Sending…' : 'Send Message'}
                </button>
                <p className="text-[11px] leading-relaxed text-muted">
                  Your details are used only to respond to this enquiry. See our{' '}
                  <a href="/privacy-policy" className="font-medium text-yinmn hover:underline">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
