import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ALL_SERVICES, COMPANY, SERVICE_GROUPS, TECHNIQUES } from '../data/content';
import { usePageMeta } from '../lib/meta';
import { btnPrimary, btnSecondary } from '../lib/ui';

const PRODUCTION_POINTS = [
  'Automatic 8-colour carousel screen printing presses — up to 800 t-shirts per hour',
  '5,000+ screen printing impressions per day',
  '12-needle multi-head computerized embroidery for 3D puff and flat embroidery',
  'Industrial DTF lines and pneumatic heat presses for full-colour transfers',
  'Large-format sublimation printers for all-over sportswear printing',
  '100% on-site manufacturing at our Mandai works, Shukrawar Peth, Pune',
];

const QC_POINTS = [
  'Pantone true-colour matching with spectral colorimetric validation',
  '50+ wash durability standard — inks cured at high temperature to prevent cracking, peeling and fading',
  'Pre-dispatch QC station: individual trimming, steam ironing, piece-by-piece stitch and shade checks',
  'Polybag packaging and carton consolidation before dispatch',
  'Dedicated commercial account managers from quotation and proofing to delivery',
];

const BRANDING_POINTS = [
  'Logo placement and sizing shown on a digital mockup before production',
  'Pantone reference matching for brand colours across garments and accessories',
  'Vector artwork preferred: AI, CDR, EPS, PDF, SVG. High-resolution PNG and JPG accepted',
  'Production starts only after written or digital sign-off on the mockup',
];

export function Capabilities() {
  usePageMeta(
    'Capabilities — Screen, DTG, DTF, Sublimation, Vinyl Printing & Embroidery | Systemagic Printers',
    'Explore the six printing and branding methods at Systemagic Printers, Pune: screen printing, DTG, DTF, sublimation, vinyl printing and custom embroidery, plus all 30 printing services.',
  );

  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="Commercial printing & embroidery, under one roof"
        intro="Automatic carousel screen printing presses, multi-head computerized embroidery, digital sublimation and DTF lines handle high-volume corporate production at our Mandai works in Pune. Here is how each method works and where it fits best."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Capabilities' }]}
      />

      {/* Method anchor bar */}
      <div className="border-b border-line bg-white">
        <div className="container-page no-scrollbar flex gap-6 overflow-x-auto py-3.5">
          {TECHNIQUES.map((technique) => (
            <a
              key={technique.slug}
              href={`#${technique.slug}`}
              className="whitespace-nowrap text-[12.5px] font-medium text-gunmetal/70 transition-colors hover:text-yinmn"
            >
              {technique.name}
            </a>
          ))}
          <a href="#production" className="whitespace-nowrap text-[12.5px] font-medium text-gunmetal/70 transition-colors hover:text-yinmn">
            Production &amp; QC
          </a>
          <a href="#services" className="whitespace-nowrap text-[12.5px] font-medium text-gunmetal/70 transition-colors hover:text-yinmn">
            All 30 services
          </a>
        </div>
      </div>

      {/* Techniques */}
      <section className="bg-white">
        <div className="container-page space-y-16 py-14 sm:space-y-20 sm:py-16">
          {TECHNIQUES.map((technique, index) => (
            <Reveal key={technique.slug}>
              <article
                id={technique.slug}
                className="grid scroll-mt-28 gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12"
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="overflow-hidden rounded-lg border border-line bg-cream">
                    <img
                      src={technique.image}
                      alt={`${technique.name} at Systemagic Printers`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                    />
                  </div>
                  {technique.imageNote && (
                    <p className="mt-2 text-[10.5px] text-muted">{technique.imageNote}</p>
                  )}
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <p className="eyebrow text-yinmn">Method 0{index + 1}</p>
                  <h2 className="mt-2 font-serif text-[28px] leading-tight text-gunmetal sm:text-[34px]">
                    {technique.name}
                  </h2>
                  <p className="mt-2 text-[13.5px] font-medium text-yinmn">{technique.tagline}</p>
                  <div className="mt-4 space-y-3 text-[13.5px] leading-relaxed text-gunmetal/80">
                    {technique.explanation.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                        Suitable products
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                        {technique.suitable.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">Benefits</h3>
                      <ul className="mt-2 space-y-1.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                        {technique.benefits.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span aria-hidden="true" className="text-yinmn">
                              ✓
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Application examples
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {technique.applications.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-line bg-mist px-2.5 py-1.5 text-[11.5px] text-gunmetal/80"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={`/quote?product=&service=${encodeURIComponent(technique.name)}`}
                    className="mt-6 inline-flex items-center gap-2 text-[12.5px] font-semibold text-yinmn transition-colors hover:text-yinmn-dark"
                  >
                    Enquire about {technique.name} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Production, QC, branding */}
      <section id="production" className="scroll-mt-24 border-y border-[#dbe8f1] bg-[linear-gradient(180deg,#f5fafc_0%,#eaf4fa_100%)]">
        <div className="container-page py-14 sm:py-16">
          <Reveal>
            <p className="eyebrow text-yinmn">Inside the works</p>
            <h2 className="mt-2 max-w-2xl font-serif text-[28px] leading-tight text-gunmetal sm:text-[34px]">
              Production capabilities, quality control &amp; custom branding
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <Reveal className="h-full">
              <div className="h-full rounded-lg border border-line bg-white p-5 sm:p-6">
                <h3 className="font-serif text-[21px] text-gunmetal">Production capabilities</h3>
                <ul className="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                  {PRODUCTION_POINTS.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden="true" className="text-yinmn">
                        ·
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={60} className="h-full">
              <div className="h-full rounded-lg border border-line bg-white p-5 sm:p-6">
                <h3 className="font-serif text-[21px] text-gunmetal">Quality control</h3>
                <ul className="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                  {QC_POINTS.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden="true" className="text-yinmn">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120} className="h-full">
              <div className="h-full rounded-lg border border-line bg-white p-5 sm:p-6">
                <h3 className="font-serif text-[21px] text-gunmetal">Custom branding</h3>
                <ul className="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                  {BRANDING_POINTS.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden="true" className="text-yinmn">
                        ·
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[11.5px] leading-relaxed text-muted">
                  Digital mockups are prepared within 24–48 hours. GST tax invoices are issued for every shipment.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/gallery" className={btnSecondary}>
              See the factory gallery
            </Link>
            <Link to="/quote" className={btnPrimary}>
              Request a custom quote
            </Link>
          </div>
        </div>
      </section>

      {/* All 30 services */}
      <section id="services" className="scroll-mt-24 bg-white">
        <div className="container-page py-14 sm:py-16">
          <Reveal>
            <p className="eyebrow text-yinmn">Service directory</p>
            <h2 className="mt-2 font-serif text-[28px] leading-tight text-gunmetal sm:text-[34px]">
              All 30 printing services
            </h2>
            <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-muted">
              Beyond the 17 catalogue products, we print and brand a wider range of corporate merchandise and
              promotional gifts. Choose a service to start a quote request.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_GROUPS.map((group) => (
              <div key={group.group}>
                <h3 className="border-b border-line pb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-yinmn">
                  {group.group}
                </h3>
                <ul className="mt-3 space-y-1">
                  {group.items.map((service) => (
                    <li key={service}>
                      <Link
                        to={`/quote?service=${encodeURIComponent(service)}`}
                        className="group flex items-center justify-between gap-2 rounded px-2 py-1.5 text-[13px] text-gunmetal/80 transition-colors hover:bg-mist hover:text-yinmn"
                      >
                        <span>{service}</span>
                        <span aria-hidden="true" className="text-[11px] text-muted opacity-0 transition-opacity group-hover:opacity-100">
                          Enquire →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[12px] text-muted">
            {ALL_SERVICES.length} services listed · Not sure which service fits? Call{' '}
            <a href={`tel:${COMPANY.phoneMandaiRaw}`} className="font-medium text-yinmn hover:underline">
              {COMPANY.phoneMandai}
            </a>{' '}
            and our team will guide you.
          </p>
        </div>
      </section>
    </>
  );
}
