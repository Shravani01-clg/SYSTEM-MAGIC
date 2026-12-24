import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CLIENTS, PROJECTS, SECTORS, TESTIMONIALS } from '../data/content';
import { usePageMeta } from '../lib/meta';
import { btnPrimary, btnSecondary } from '../lib/ui';

export function Clients() {
  usePageMeta(
    'Clients & Reviews — Trusted by 240+ IT Firms & Corporates | Systemagic Printers',
    'Corporate clients, sectors, verified reviews and merchandise projects delivered by Systemagic Printers, Pune.',
  );

  return (
    <>
      <PageHero
        eyebrow="Clients"
        title="Trusted by 240+ IT firms, corporates & institutions"
        intro="From tech enterprises and colleges to hospitality and defence services across Pune and India, we deliver factory-direct customised printing with consistent quality."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Clients' }]}
      />

      {/* Sectors */}
      <section className="border-b border-line bg-white">
        <div className="container-page flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Sectors we serve</p>
          <div className="flex flex-wrap gap-2">
            {SECTORS.map((sector) => (
              <span
                key={sector}
                className="rounded-md border border-line bg-mist px-2.5 py-1.5 text-[11.5px] text-gunmetal/80"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Logo grid */}
      <section className="bg-white">
        <div className="container-page py-12 sm:py-14">
          <h2 className="text-center font-serif text-[26px] text-gunmetal sm:text-[30px]">Client logos</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-[12.5px] leading-relaxed text-muted">
            A selection of organisations that have ordered custom merchandise from Systemagic Printers.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="flex h-[84px] items-center justify-center rounded-md border border-line bg-white px-4 transition-colors hover:border-powder"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  loading="lazy"
                  className="max-h-11 w-auto max-w-[150px] object-contain opacity-85 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-[#dbe8f1] bg-[linear-gradient(180deg,#f5fafc_0%,#eaf4fa_100%)]">
        <div className="container-page py-14 sm:py-16">
          <Reveal className="text-center">
            <p className="eyebrow text-yinmn">Verified reviews</p>
            <h2 className="mt-2 font-serif text-[26px] text-gunmetal sm:text-[32px]">
              Real client reviews &amp; Pune experience
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-[12.5px] leading-relaxed text-muted">
              Feedback from corporate teams, event organisers and businesses that partner with Systemagic
              Printers.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((testimonial, index) => (
              <Reveal key={`${testimonial.role}-${index}`} delay={(index % 3) * 60} className="h-full">
                <figure className="flex h-full flex-col rounded-lg border border-line bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[14px] tracking-[0.08em] text-sienna" aria-label="5 out of 5 stars">
                      ★★★★★
                    </span>
                    <span className="rounded bg-mist px-2 py-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-yinmn">
                      {testimonial.verifiedName ? 'Verified client' : 'Client review'}
                    </span>
                  </div>
                  <blockquote className="mt-4 flex-1 text-[13px] leading-relaxed text-gunmetal/85">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-yinmn/10 text-[11.5px] font-semibold uppercase text-yinmn">
                      {testimonial.verifiedName && testimonial.name
                        ? testimonial.name
                            .split(' ')
                            .map((part) => part[0])
                            .join('')
                        : testimonial.role
                            .split(' ')
                            .slice(0, 2)
                            .map((part) => part[0])
                            .join('')}
                    </span>
                    <span>
                      <span className="block text-[12.5px] font-semibold text-gunmetal">
                        {testimonial.verifiedName && testimonial.name ? testimonial.name : testimonial.role}
                      </span>
                      <span className="block text-[11px] text-muted">
                        {testimonial.verifiedName && testimonial.name ? `${testimonial.role} · ` : 'Name withheld · '}
                        {testimonial.location}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="bg-white">
        <div className="container-page py-14 sm:py-16">
          <Reveal>
            <p className="eyebrow text-yinmn">Merchandise projects</p>
            <h2 className="mt-2 font-serif text-[26px] text-gunmetal sm:text-[32px]">Recent corporate projects</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {PROJECTS.map((project, index) => (
              <Reveal key={project.title} delay={index * 60} className="h-full">
                <article className="flex h-full flex-col rounded-lg border border-line p-5 sm:p-6">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-yinmn">{project.client}</p>
                  <h3 className="mt-2 font-serif text-[20px] leading-snug text-gunmetal">{project.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{project.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4 rounded-lg border border-line bg-mist px-5 py-6 sm:px-7">
            <div className="min-w-0 flex-1">
              <h2 className="font-serif text-[22px] text-gunmetal sm:text-[26px]">
                Want your logo on a sample before you commit?
              </h2>
              <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-muted">
                Share your artwork and quantities. We will send a digital mockup and quotation — and you can
                inspect fabric swatches at our Mandai works or Wakad branch.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/quote" className={btnPrimary}>
                Request a Quote
              </Link>
              <Link to="/catalogue" className={btnSecondary}>
                View Catalogue
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
