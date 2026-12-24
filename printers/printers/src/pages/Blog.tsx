import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { BLOG_POSTS } from '../data/content';
import { usePageMeta } from '../lib/meta';

export function Blog() {
  usePageMeta(
    'Blog — Printing & Procurement Guides | Systemagic Printers',
    'Technical guides on corporate apparel, promotional umbrellas, caps, hoodies and t-shirt printing methods from the Systemagic Printers team in Pune.',
  );

  return (
    <>
      <PageHero
        eyebrow="Printing & procurement guides"
        title="Blog"
        intro="Technical breakdowns of fabric GSM, screen vs DTF printing techniques, corporate gifting ideas and promotional merchandise guides from Pune’s printing specialists."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
      />

      <section className="bg-white">
        <div className="container-page py-12 sm:py-14">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post, index) => (
              <Reveal key={post.slug} delay={(index % 3) * 60} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-shadow duration-300 hover:shadow-[0_14px_40px_rgba(41,50,65,0.08)]">
                  <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-cream">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px]">
                      <span className="font-semibold uppercase tracking-[0.13em] text-yinmn">{post.category}</span>
                      <span className="text-muted">
                        {post.date} · {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-[21px] leading-snug text-gunmetal">
                      <Link to={`/blog/${post.slug}`} className="transition-colors hover:text-yinmn">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted">{post.excerpt}</p>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[12.5px] font-semibold text-yinmn transition-colors hover:text-yinmn-dark"
                    >
                      Read article <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
