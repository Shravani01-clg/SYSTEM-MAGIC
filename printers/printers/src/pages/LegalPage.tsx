import { PageHero } from '../components/PageHero';
import {
  COMPANY,
  PRIVACY_SECTIONS,
  REFUND_SECTIONS,
  SHIPPING_SECTIONS,
  TERMS_SECTIONS,
  type LegalSection,
} from '../data/content';
import { usePageMeta } from '../lib/meta';

export type LegalKind = 'privacy' | 'terms' | 'shipping' | 'refund';

const LEGAL: Record<
  LegalKind,
  { eyebrow: string; title: string; intro: string; sections: LegalSection[]; metaTitle: string }
> = {
  privacy: {
    eyebrow: 'DPDPA 2023 compliance & IP protection',
    title: 'Privacy Policy & Client Artwork Confidentiality',
    intro: 'Last updated: October 2026 · Systemagic Printers Pvt. Ltd., Pune, Maharashtra.',
    sections: PRIVACY_SECTIONS,
    metaTitle: 'Privacy Policy — Systemagic Printers Pvt. Ltd.',
  },
  terms: {
    eyebrow: 'Commercial B2B operations',
    title: 'Terms & Conditions',
    intro: 'Systemagic Printers Pvt. Ltd. — commercial printing guidelines.',
    sections: TERMS_SECTIONS,
    metaTitle: 'Terms & Conditions — Systemagic Printers Pvt. Ltd.',
  },
  shipping: {
    eyebrow: 'Dispatch & delivery',
    title: 'Shipping & Delivery',
    intro: 'How production, dispatch and delivery work for bulk corporate orders.',
    sections: SHIPPING_SECTIONS,
    metaTitle: 'Shipping & Delivery — Systemagic Printers Pvt. Ltd.',
  },
  refund: {
    eyebrow: 'Custom manufacturing orders',
    title: 'Cancellation & Refund Policy',
    intro: 'How cancellations, design changes and quality concerns are handled for custom bulk orders.',
    sections: REFUND_SECTIONS,
    metaTitle: 'Cancellation & Refund Policy — Systemagic Printers Pvt. Ltd.',
  },
};

export function LegalPage({ kind }: { kind: LegalKind }) {
  const content = LEGAL[kind];
  usePageMeta(content.metaTitle, `${content.title} — Systemagic Printers Pvt. Ltd., Pune.`);

  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        intro={content.intro}
        crumbs={[{ label: 'Home', to: '/' }, { label: content.title }]}
      />
      <section className="bg-white">
        <div className="container-page grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_280px]">
          <article className="max-w-3xl">
            {content.sections.map((section) => (
              <section key={section.heading} className="mb-8">
                <h2 className="font-serif text-[22px] leading-snug text-gunmetal sm:text-[25px]">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-[13.5px] leading-relaxed text-gunmetal/80">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-gunmetal/80">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-yinmn/70" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-lg border border-line bg-mist p-5 text-[12.5px] leading-relaxed text-gunmetal/80">
              <h2 className="font-serif text-[20px] text-gunmetal">Questions about this policy?</h2>
              <p className="mt-2">
                Contact our commercial desk and we will help with your order, quotation or data request.
              </p>
              <p className="mt-3">
                <a href={`tel:${COMPANY.phoneMandaiRaw}`} className="font-medium text-yinmn hover:underline">
                  {COMPANY.phoneMandai}
                </a>
                <br />
                <a href={`mailto:${COMPANY.email}`} className="font-medium text-yinmn hover:underline">
                  {COMPANY.email}
                </a>
              </p>
              <p className="mt-3 text-[11.5px] text-muted">
                {COMPANY.legalName}
                <br />
                2nd Floor, Ankita Chambers, 351, Chhatrapati Shivaji Maharaj Rd, Mandai, Shukrawar Peth, Pune 411002
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
