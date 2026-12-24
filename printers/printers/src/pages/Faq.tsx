import { Link } from 'react-router-dom';
import { Accordion } from '../components/Accordion';
import { PageHero } from '../components/PageHero';
import { COMPANY, FAQS } from '../data/content';
import { usePageMeta } from '../lib/meta';
import { btnPrimary, btnSecondary } from '../lib/ui';

export function Faq() {
  usePageMeta(
    'FAQ — MOQ, Artwork, Printing Methods, Pricing & Delivery | Systemagic Printers',
    'Answers to common questions about minimum order quantities, logo customisation, artwork uploads, printing methods, pricing, production time, bulk orders and samples.',
  );

  return (
    <>
      <PageHero
        eyebrow="Customer support & procurement FAQ"
        title="Frequently Asked Questions"
        intro="Everything you need to know about placing bulk custom printing and promotional merchandise orders with Systemagic Printers, Pune."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
      />

      <section className="bg-white">
        <div className="container-page py-10 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
            <div>
              <Accordion items={FAQS} defaultOpen={0} />
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-lg border border-line bg-mist p-5">
                <h2 className="font-serif text-[21px] text-gunmetal">Still have questions?</h2>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  Talk directly with our technical printing team at our central Pune facility.
                </p>
                <div className="mt-4 space-y-2 text-[13px]">
                  <p>
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Call direct
                    </span>
                    <a href={`tel:${COMPANY.phoneMandaiRaw}`} className="font-medium text-yinmn hover:underline">
                      {COMPANY.phoneMandai}
                    </a>
                  </p>
                  <p>
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Wakad / PCMC branch
                    </span>
                    <a href={`tel:${COMPANY.phoneWakadRaw}`} className="font-medium text-yinmn hover:underline">
                      {COMPANY.phoneWakad}
                    </a>
                  </p>
                  <p>
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Email
                    </span>
                    <a href={`mailto:${COMPANY.email}`} className="font-medium text-yinmn hover:underline">
                      {COMPANY.email}
                    </a>
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link to="/quote" className={`${btnPrimary} w-full`}>
                    Request a Quote
                  </Link>
                  <a
                    href={COMPANY.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnSecondary} w-full`}
                  >
                    WhatsApp desk
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
