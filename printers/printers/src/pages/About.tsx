import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { COMPANY, STATS } from '../data/content';
import { usePageMeta } from '../lib/meta';
import { btnPrimary, btnSecondary } from '../lib/ui';

const FACTS = [
  { value: '500+', label: 'Corporate clients' },
  { value: '61', label: 'Pune & PCMC service localities' },
  { value: '100%', label: 'B2B GST invoicing' },
];

const MACHINERY = [
  'Automatic 8-colour carousel screen printing presses',
  '12-needle multi-head computerized embroidery units',
  'Industrial DTF lines and pneumatic heat presses',
  'Large-format sublimation printers',
];

const CERTIFICATES = ['ISO 9001 certificate', 'Form Registration', 'MOQ Certificate'];

export function About() {
  usePageMeta(
    'About Us — Systemagic Printers Pvt. Ltd., Pune',
    'Systemagic Printers Pvt. Ltd. is a B2B commercial printing and corporate merchandise manufacturer in Pune, with works at Mandai, Shukrawar Peth and a branch at Wakad for PCMC and the IT corridor.',
  );

  return (
    <>
      <PageHero
        eyebrow="Established commercial printing excellence"
        title="The trusted name in B2B printing across Pune"
        intro="From our central manufacturing facility in Mandai, Shukrawar Peth to our Wakad branch serving the IT corridor, Systemagic Printers empowers enterprises with custom merchandise."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Story */}
      <section className="bg-white">
        <div className="container-page grid gap-10 py-14 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow text-yinmn">Our story</p>
            <h2 className="mt-3 font-serif text-[28px] leading-tight text-gunmetal sm:text-[34px]">
              Pioneering precision printing &amp; corporate apparel in Pune
            </h2>
            <div className="mt-5 space-y-4 text-[13.5px] leading-relaxed text-gunmetal/80">
              <p>
                From the initial launch of our commercial printing operations, {COMPANY.legalName} has committed to
                elevating the standard of promotional apparel and corporate gifting throughout Pune and PCMC. We
                understand that every garment, umbrella and branded accessory represents your company’s prestige
                in front of clients, employees and stakeholders.
              </p>
              <p>
                We operate modern automatic carousel screen printing machines, multi-head computer embroidery
                units, high-pressure digital heat presses and large-format sublimation printers.
              </p>
              <p>
                Whether manufacturing 50 polo t-shirts for an IT startup in Hinjewadi or 10,000 promotional
                umbrellas for a corporate campaign in Hadapsar, we deliver crisp results, exact Pantone shade
                matching and durable fabrics that withstand repeated industrial laundering.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
              {FACTS.map((fact) => (
                <div key={fact.label}>
                  <dd className="font-serif text-[26px] leading-none text-yinmn sm:text-[30px]">{fact.value}</dd>
                  <dt className="mt-1.5 text-[11px] leading-snug text-muted">{fact.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-lg border border-line bg-mist p-6 sm:p-7">
              <img
                src="/images/company/logo.png"
                alt="Systemagic Printers Pvt. Ltd. logo"
                className="h-16 w-auto object-contain"
              />
              <h3 className="mt-5 font-serif text-[21px] text-gunmetal">Why teams choose Systemagic</h3>
              <ul className="mt-3 space-y-2.5 text-[12.5px] leading-relaxed text-gunmetal/80">
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-yinmn">✓</span>
                  <span>100% on-site manufacturing at our Mandai works — no job-work hand-offs.</span>
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-yinmn">✓</span>
                  <span>Pantone true-colour matching with spectral colorimetric validation.</span>
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-yinmn">✓</span>
                  <span>Digital mockups in 24–48 hours and written sign-off before every production run.</span>
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-yinmn">✓</span>
                  <span>50+ wash durability standard on printed apparel.</span>
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-yinmn">✓</span>
                  <span>100% B2B GST invoicing with input tax credit.</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-[#dbe8f1] bg-[linear-gradient(180deg,#f5fafc_0%,#eaf4fa_100%)]">
        <div className="container-page grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-[28px] leading-none text-yinmn sm:text-[34px]">{stat.value}</p>
              <p className="mt-2 text-[11px] text-gunmetal/65">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Facility + certificates */}
      <section className="bg-white">
        <div className="container-page grid gap-8 py-14 sm:py-16 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-lg border border-line p-6 sm:p-7">
              <p className="eyebrow text-yinmn">Our works</p>
              <h2 className="mt-2 font-serif text-[26px] text-gunmetal">Machinery at our Mandai facility</h2>
              <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-gunmetal/80">
                {MACHINERY.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-yinmn">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/capabilities"
                className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-semibold text-yinmn hover:text-yinmn-dark"
              >
                See printing capabilities <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={60} className="h-full">
            <div className="h-full rounded-lg border border-line p-6 sm:p-7">
              <p className="eyebrow text-yinmn">Certificates</p>
              <h2 className="mt-2 font-serif text-[26px] text-gunmetal">Registrations on file</h2>
              <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-gunmetal/80">
                {CERTIFICATES.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-yinmn">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] leading-relaxed text-muted">
                Certificates are published on the company’s certificate page. Ask our sales desk for copies or the
                relevant compliance documents with your quotation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Locations */}
      <section className="border-t border-line bg-mist">
        <div className="container-page py-14 sm:py-16">
          <Reveal>
            <p className="eyebrow text-yinmn">Verified locations</p>
            <h2 className="mt-2 font-serif text-[28px] text-gunmetal sm:text-[32px]">Visit our Pune offices</h2>
          </Reveal>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {COMPANY.offices.map((office) => (
              <Reveal key={office.name} className="h-full">
                <div className="flex h-full flex-col rounded-lg border border-line bg-white p-6">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-yinmn">{office.role}</p>
                  <h3 className="mt-1.5 font-serif text-[24px] text-gunmetal">{office.name}</h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-gunmetal/80">{office.address}</p>
                  <p className="mt-4 text-[13px]">
                    <span className="text-muted">Direct phone: </span>
                    <a href={`tel:${office.phoneRaw}`} className="font-medium text-yinmn hover:underline">
                      {office.phone}
                    </a>
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Systemagic Printers ${office.name} Pune`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md border border-line px-3.5 py-2 text-[12px] font-medium text-gunmetal transition-colors hover:border-yinmn hover:text-yinmn"
                    >
                      Get directions
                    </a>
                    <a
                      href={`${COMPANY.whatsapp}?text=${encodeURIComponent('Hello Systemagic Printers, I would like to schedule an on-site meeting.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md border border-line px-3.5 py-2 text-[12px] font-medium text-gunmetal transition-colors hover:border-yinmn hover:text-yinmn"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className={btnPrimary}>
              Contact our sales desks
            </Link>
            <Link to="/gallery" className={btnSecondary}>
              View the factory gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
