import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { GALLERY_ITEMS } from '../data/content';
import { usePageMeta } from '../lib/meta';

export function Gallery() {
  usePageMeta(
    'Gallery / Our Work — Factory & Custom Creations | Systemagic Printers',
    'A glimpse into the Systemagic Printers production facility in Mandai, Shukrawar Peth, Pune: screen printing, embroidery, DTF and heat press units, quality inspection and custom merchandise.',
  );

  return (
    <>
      <PageHero
        eyebrow="Gallery / Our work"
        title="Machinery, infrastructure & custom creations"
        intro="A glimpse into our commercial production facility in Mandai, Shukrawar Peth, Pune, and some of the custom merchandise we manufacture for corporate teams."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <section className="bg-white">
        <div className="container-page py-12 sm:py-14">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 60} className="h-full">
                <figure className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-cream">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="flex flex-1 flex-col p-5">
                    <p className="text-[9.5px] font-semibold uppercase tracking-[0.15em] text-yinmn">{item.category}</p>
                    <h2 className="mt-1.5 font-serif text-[20px] leading-snug text-gunmetal">{item.title}</h2>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{item.description}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
