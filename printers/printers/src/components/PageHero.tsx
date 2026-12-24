import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
}

/** Compact light-blue page header used on inner pages. */
export function PageHero({ eyebrow, title, intro, crumbs, children }: PageHeroProps) {
  return (
    <section className="border-b border-[#d8e6f0] bg-[linear-gradient(160deg,#eff6fb_0%,#e4f1f9_60%,#dcecf6_100%)]">
      <div className="container-page py-10 sm:py-14">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 text-[11.5px] text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              {crumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-muted/50">
                      /
                    </span>
                  )}
                  {crumb.to ? (
                    <Link to={crumb.to} className="transition-colors hover:text-yinmn">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-gunmetal/80">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="eyebrow text-yinmn">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-[32px] leading-[1.1] text-gunmetal sm:text-[44px]">
          {title}
        </h1>
        {intro && <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-gunmetal/70 sm:text-[15px]">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
