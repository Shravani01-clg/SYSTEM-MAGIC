import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { BLOG_POSTS, BLOG_BY_SLUG } from '../data/content';
import { FEATURED_PRODUCTS } from '../data/products';
import { usePageMeta } from '../lib/meta';
import { btnPrimary, btnSecondary } from '../lib/ui';
import { NotFound } from './NotFound';

function readingMinutes(sections: { paragraphs?: string[]; bullets?: string[] }[]): number {
  const words = sections.reduce((sum, section) => {
    const text = [...(section.paragraphs ?? []), ...(section.bullets ?? [])].join(' ');
    return sum + text.split(/\s+/).filter(Boolean).length;
  }, 0);
  return Math.max(1, Math.round(words / 200));
}

export function BlogArticle() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? BLOG_BY_SLUG[slug] : undefined;

  usePageMeta(
    post ? `${post.title} | Systemagic Printers Blog` : 'Article not found — Systemagic Printers',
    post?.excerpt,
  );

  if (!post) return <NotFound />;

  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);
  const suggested = FEATURED_PRODUCTS.slice(0, 3);

  return (
    <>
      <section className="border-b border-[#d8e6f0] bg-[linear-gradient(160deg,#eff6fb_0%,#e4f1f9_60%,#dcecf6_100%)]">
        <div className="container-page py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-5 text-[11.5px] text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="hover:text-yinmn">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted/50">
                /
              </li>
              <li>
                <Link to="/blog" className="hover:text-yinmn">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted/50">
                /
              </li>
              <li className="text-gunmetal/80">{post.category}</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
              <span className="rounded bg-white/80 px-2.5 py-1 font-semibold uppercase tracking-[0.13em] text-yinmn">
                {post.category}
              </span>
              <span className="text-muted">
                Published {post.date} · {readingMinutes(post.sections)} min read
              </span>
            </div>
            <h1 className="mt-4 font-serif text-[32px] leading-[1.12] text-gunmetal sm:text-[44px]">{post.title}</h1>
            <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-gunmetal/70 sm:text-[15px]">{post.excerpt}</p>
          </div>
        </div>
      </section>

      <article className="bg-white">
        <div className="container-page py-10 sm:py-12">
          <div className="overflow-hidden rounded-lg border border-line bg-cream">
            <img
              src={post.image}
              alt={post.title}
              className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
            />
          </div>

          <div className="mx-auto mt-9 max-w-3xl">
            {post.sections.map((section, index) => (
              <section key={`${section.heading ?? 'intro'}-${index}`} className="mb-7">
                {section.heading && (
                  <h2 className="mb-3 font-serif text-[24px] leading-snug text-gunmetal">{section.heading}</h2>
                )}
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mb-3.5 text-[14px] leading-relaxed text-gunmetal/80">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mb-3.5 space-y-2 text-[13.5px] leading-relaxed text-gunmetal/80">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-yinmn/70" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-8 rounded-lg border border-line bg-mist p-5 sm:p-6">
              <p className="eyebrow text-yinmn">Systemagic Technical Desk</p>
              <h2 className="mt-2 font-serif text-[22px] text-gunmetal">Planning a bulk merchandise order?</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Share your logo, quantities and delivery timeline. Our Pune sales desk will send a quotation and
                digital mockup.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/quote" className={btnPrimary}>
                  Request a Quote
                </Link>
                <Link to="/catalogue" className={btnSecondary}>
                  Browse Catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-line bg-white">
        <div className="container-page py-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-serif text-[26px] text-gunmetal">Related guides</h2>
            <Link to="/blog" className="text-[12.5px] font-semibold text-yinmn hover:text-yinmn-dark">
              All articles →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition-shadow hover:shadow-[0_14px_40px_rgba(41,50,65,0.08)]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-cream">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-yinmn">{item.category}</p>
                  <h3 className="mt-1.5 font-serif text-[18px] leading-snug text-gunmetal group-hover:text-yinmn">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="font-serif text-[26px] text-gunmetal">Popular products</h2>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
              {suggested.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
