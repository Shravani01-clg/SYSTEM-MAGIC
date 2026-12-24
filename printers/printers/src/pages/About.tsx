import { useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { COMPANY, STATS } from '../data/content';
import { usePageMeta } from '../lib/meta';
import { btnPrimary, btnSecondary } from '../lib/ui';

const FACTS = [
  { value: '1999', label: 'Established in Pune' },
  { value: '2', label: 'Mandai & Wakad desks' },
  { value: '100%', label: 'B2B GST invoicing' },
];

const MILESTONES = [
  {
    year: '1999',
    tag: 'Mandai Works',
    title: 'Rooted in Shukrawar Peth',
    summary: 'Built an in-house press floor so B2B runs never depend on outside job-work hand-offs.',
  },
  {
    year: 'Pantone',
    tag: 'Color Lab',
    title: 'Spectral shade discipline',
    summary: 'Matched corporate palettes across cotton, blends, caps, and umbrellas before press lock.',
  },
  {
    year: 'Wakad',
    tag: 'PCMC & IT Corridor',
    title: 'Closer to Hinjewadi teams',
    summary: 'Faster sampling, 24–48h digital mockups, and direct coordination for recurring orders.',
  },
] as const;

const FLOOR_ITEMS = [
  {
    id: 'press',
    label: '8-Colour Carousel',
    detail: 'Automatic screen printing presses for high-volume Pantone runs',
    spec: 'Pantone-matched · 50+ wash durability',
    src: '/images/factory/screen-printing.jpg',
    alt: 'Automatic screen printing press at Mandai works',
  },
  {
    id: 'embroidery',
    label: '12-Needle Heads',
    detail: 'Computerized multi-head embroidery units for polos, caps & jackets',
    spec: 'Digitized density · zero-pucker backing',
    src: '/images/factory/embroidery.jpg',
    alt: 'Multi-head embroidery machines in production',
  },
  {
    id: 'qc',
    label: 'QC & Dispatch',
    detail: 'Industrial DTF lines, pneumatic heat presses & pre-pack inspection',
    spec: '24–48h mockups · carton sign-off',
    src: '/images/factory/qc-inspection.jpg',
    alt: 'Quality control inspection before dispatch',
  },
] as const;

const MACHINERY = [
  'Automatic 8-colour carousel screen printing presses',
  '12-needle multi-head computerized embroidery units',
  'Industrial DTF lines and pneumatic heat presses',
  'Large-format sublimation printers',
];

const CERTIFICATES = ['ISO 9001 certificate', 'Form Registration', 'MOQ Certificate'];

const FLOOR_CYCLE_MS = 4800;

const LOCAL_MOTION_CSS = `
  @keyframes aboutEnter {
    from {
      opacity: 0;
      transform: translate3d(0, 22px, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }
  @keyframes aboutKenBurns {
    0% {
      transform: scale(1.02) translate3d(0, 0, 0);
    }
    50% {
      transform: scale(1.09) translate3d(-1.2%, -0.8%, 0);
    }
    100% {
      transform: scale(1.02) translate3d(0, 0, 0);
    }
  }
  @keyframes aboutTicker {
    0% {
      transform: translate3d(0, 0, 0);
    }
    100% {
      transform: translate3d(-50%, 0, 0);
    }
  }
  @keyframes aboutPulseDot {
    0%, 100% {
      transform: scale(1);
      opacity: 0.95;
    }
    50% {
      transform: scale(1.55);
      opacity: 0.4;
    }
  }
  .about-enter {
    animation: aboutEnter 0.72s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .about-kenburns {
    animation: aboutKenBurns 11s ease-in-out infinite;
  }
  .about-ticker-track {
    display: flex;
    width: max-content;
    animation: aboutTicker 26s linear infinite;
  }
  .about-ticker-wrap:hover .about-ticker-track {
    animation-play-state: paused;
  }
  .about-pulse-dot {
    animation: aboutPulseDot 2.2s ease-in-out infinite;
  }
  .about-reveal {
    opacity: 0;
    transform: translate3d(0, 20px, 0);
    transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .about-reveal[data-visible="true"] {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
  @media (prefers-reduced-motion: reduce) {
    .about-enter,
    .about-kenburns,
    .about-ticker-track,
    .about-pulse-dot,
    .about-reveal {
      animation: none !important;
      transition: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
`;

function parseMetric(raw: string): { prefix: string; target: number; suffix: string; decimals: number } | null {
  const match = raw.trim().match(/^([^\d.-]*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const numStr = match[2].replace(/,/g, '');
  const target = Number(numStr);
  if (Number.isNaN(target)) return null;
  const decimals = (numStr.split('.')[1] ?? '').length;
  return { prefix: match[1], target, suffix: match[3], decimals };
}

function CountUpMetric({ value, active }: { value: string; active: boolean }) {
  const parsed = useMemo(() => parseMetric(value), [value]);
  const [display, setDisplay] = useState(parsed ? `${parsed.prefix}0${parsed.suffix}` : value);

  useEffect(() => {
    if (!active || !parsed) {
      if (active) setDisplay(value);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    let raf = 0;
    const duration = 950;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = parsed.target * eased;
      const formatted =
        parsed.decimals > 0
          ? current.toFixed(parsed.decimals)
          : Math.round(current).toLocaleString();
      setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, parsed, value]);

  return <>{display}</>;
}

export function About() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [activeFloorIdx, setActiveFloorIdx] = useState(0);
  const [cycleProgress, setCycleProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const [metricsActive, setMetricsActive] = useState(false);
  const [dossierTab, setDossierTab] = useState<'machinery' | 'certificates'>('machinery');
  const [activeOfficeIdx, setActiveOfficeIdx] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  usePageMeta(
    'About Us — Systemagic Printers Pvt. Ltd., Pune',
    'Systemagic Printers Pvt. Ltd. is a B2B commercial printing and corporate merchandise manufacturer in Pune, with works at Mandai, Shukrawar Peth and a branch at Wakad for PCMC and the IT corridor.',
  );

  // Scroll progress + gentle parallax
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
      setParallaxOffset(Math.min(36, window.scrollY * 0.07));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Continuous auto-cycling station showcase with progress bar
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(1, elapsed / FLOOR_CYCLE_MS);
      setCycleProgress(pct);
      if (pct >= 1) {
        setActiveFloorIdx((prev) => (prev + 1) % FLOOR_ITEMS.length);
        return;
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [activeFloorIdx, isPaused]);

  // Trigger count-up metrics once visible
  useEffect(() => {
    const el = metricsRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMetricsActive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMetricsActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Section reveal observer
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-about-reveal]'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.setAttribute('data-visible', 'true'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dossierTab]);

  const markBroken = (src: string) =>
    setBrokenImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));

  const selectFloor = (idx: number) => {
    setActiveFloorIdx(idx);
    setCycleProgress(0);
  };

  const handleCollagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 6).toFixed(2)),
      ry: Number((nx * 7).toFixed(2)),
      tx: Number((nx * 10).toFixed(1)),
      ty: Number((ny * 8).toFixed(1)),
    });
  };

  const resetCollagePointer = () => setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 });

  const featuredFloor = FLOOR_ITEMS[activeFloorIdx] ?? FLOOR_ITEMS[0];
  const insetFloor = FLOOR_ITEMS[(activeFloorIdx + 1) % FLOOR_ITEMS.length];

  const tickerItems = [
    '8-Colour Carousel Screen Press',
    '12-Needle Embroidery Heads',
    'Pantone Spectral Matching',
    '24–48h Digital Mockups',
    '50+ Wash Durability',
    '100% B2B GST Invoicing',
    'Mandai Works · Wakad Desk',
  ];

  return (
    <div ref={rootRef} className="relative overflow-x-clip">
      <style>{LOCAL_MOTION_CSS}</style>

      {/* Restrained scroll hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px] origin-left bg-[#c2410c] motion-reduce:hidden"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <PageHero
        eyebrow="Established commercial printing excellence"
        title="Pune’s trusted name in B2B printing"
        intro="From our central manufacturing facility in Mandai, Shukrawar Peth to our Wakad branch serving the IT corridor, Systemagic Printers empowers enterprises with custom merchandise."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Continuous press-floor ticker */}
      <div className="about-ticker-wrap overflow-hidden border-y border-line bg-[#fffaf5] py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gunmetal/75">
        <div className="about-ticker-track">
          {[...tickerItems, ...tickerItems].map((label, i) => (
            <span key={`${label}-${i}`} className="mx-6 inline-flex items-center gap-6 whitespace-nowrap">
              <span>{label}</span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#c2410c]/70" />
            </span>
          ))}
        </div>
      </div>

      {/* Upper section: Studio bar + live auto-cycling rail + interactive collage */}
      <section className="relative border-b border-line bg-[linear-gradient(180deg,#f5f9fc_0%,#fffaf5_48%,#ffffff_100%)]">
        <div className="container-page py-14 sm:py-20">
          {/* Studio bar */}
          <div className="about-enter mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <div className="flex items-center gap-3.5">
              {!brokenImages['/images/company/logo.png'] && (
                <img
                  src="/images/company/logo.png"
                  alt="Systemagic Printers Pvt. Ltd. logo"
                  onError={() => markBroken('/images/company/logo.png')}
                  className="h-11 w-auto object-contain transition-transform duration-300 hover:scale-105"
                />
              )}
              <div>
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="about-pulse-dot inline-block h-2 w-2 rounded-full bg-[#c2410c]"
                  />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c2410c]">
                    {COMPANY.legalName}
                  </p>
                </div>
                <p className="text-[13.5px] text-gunmetal/75">
                  On-site Mandai works · Wakad IT-corridor desk
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
              {FLOOR_ITEMS.map((item, idx) => {
                const isActive = idx === activeFloorIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectFloor(idx)}
                    className={`relative overflow-hidden border-b-2 px-3 py-1.5 font-medium transition-colors ${
                      isActive
                        ? 'border-[#c2410c] text-gunmetal'
                        : 'border-transparent text-gunmetal/60 hover:text-gunmetal'
                    }`}
                  >
                    0{idx + 1} · {item.label}
                    {isActive && !isPaused && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#ea580c]/45 motion-reduce:hidden"
                        style={{ transform: `scaleX(${cycleProgress})` }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 3-step studio rail */}
          <div className="about-enter mb-12 grid gap-3 sm:grid-cols-3" style={{ animationDelay: '70ms' }}>
            {MILESTONES.map((step, idx) => {
              const active = idx === activeFloorIdx;
              return (
                <button
                  key={step.tag}
                  type="button"
                  onClick={() => selectFloor(idx)}
                  className={`group relative overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 ${
                    active
                      ? '-translate-y-0.5 border-[#c2410c]/60 bg-white shadow-sm'
                      : 'border-line bg-white/70 hover:border-[#c2410c]/35 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em]">
                    <span className={active ? 'text-[#c2410c]' : 'text-yinmn'}>{step.tag}</span>
                    <span className="font-mono text-muted">{step.year}</span>
                  </div>
                  <p className="mt-1.5 font-serif text-[20px] text-gunmetal">{step.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-gunmetal/75">{step.summary}</p>
                  <span
                    aria-hidden="true"
                    className="mt-3 block h-[2px] origin-left bg-[#c2410c] transition-transform duration-200 motion-reduce:hidden"
                    style={{
                      transform: `scaleX(${active ? (isPaused ? 1 : cycleProgress) : 0})`,
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div ref={metricsRef} className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-14">
            <Reveal className="about-enter">
              <h2 className="font-serif text-[34px] leading-[1.1] tracking-tight text-gunmetal sm:text-[46px]">
                Pioneering precision printing &amp;{' '}
                <span className="underline decoration-[#ea580c]/55 decoration-2 underline-offset-[6px]">
                  corporate apparel
                </span>{' '}
                in Pune
              </h2>

              <div className="mt-6 space-y-5 text-[15.5px] leading-[1.78] text-gunmetal/85 sm:text-[17px]">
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

              <dl className="mt-9 grid grid-cols-3 gap-6 border-t border-line pt-7">
                {FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-l-2 border-[#ea580c]/45 pl-4 transition-colors duration-200 hover:border-[#c2410c]"
                  >
                    <dd className="font-serif text-[34px] leading-none tabular-nums text-yinmn sm:text-[44px]">
                      <CountUpMetric value={fact.value} active={metricsActive} />
                    </dd>
                    <dt className="mt-2 text-[13px] leading-snug text-muted">{fact.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Offset editorial collage with scroll parallax + pointer tilt + auto-cycle */}
            <Reveal delay={80} className="about-enter">
              <div
                onPointerMove={handleCollagePointerMove}
                onPointerLeave={() => {
                  resetCollagePointer();
                  setIsPaused(false);
                }}
                onPointerEnter={() => setIsPaused(true)}
                className="relative pb-10 [perspective:1200px] sm:pr-8"
                style={{ transform: `translate3d(0, ${-parallaxOffset * 0.35}px, 0)` }}
              >
                <div
                  className="transition-transform duration-300 ease-out motion-reduce:transform-none"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  <figure className="relative overflow-hidden rounded-xl border border-line bg-mist shadow-sm">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {FLOOR_ITEMS.map((item, idx) => {
                        const visible = idx === activeFloorIdx;
                        if (brokenImages[item.src]) return null;
                        return (
                          <img
                            key={item.id}
                            src={item.src}
                            alt={item.alt}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            onError={() => markBroken(item.src)}
                            className={`about-kenburns absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
                              visible ? 'opacity-100' : 'pointer-events-none opacity-0'
                            }`}
                          />
                        );
                      })}
                      {brokenImages[featuredFloor.src] && (
                        <div className="flex h-full items-center justify-center text-sm text-muted">
                          Floor image unavailable
                        </div>
                      )}
                    </div>
                    <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-white px-5 py-3.5 text-[13px]">
                      <span className="font-semibold text-gunmetal">{featuredFloor.label}</span>
                      <span className="text-[#c2410c]">{featuredFloor.spec}</span>
                    </figcaption>
                  </figure>
                </div>

                {/* Overlapping inset tile with counter-drift */}
                <button
                  type="button"
                  onClick={() => selectFloor((activeFloorIdx + 1) % FLOOR_ITEMS.length)}
                  className="mt-4 flex w-full items-center gap-4 rounded-xl border border-line bg-white p-3.5 text-left shadow-md transition-all duration-300 hover:border-[#c2410c]/55 sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[74%]"
                  style={{
                    transform: `translate3d(${-tilt.tx * 0.65}px, ${-tilt.ty * 0.65}px, 0)`,
                  }}
                >
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-mist">
                    {!brokenImages[insetFloor.src] && (
                      <img
                        src={insetFloor.src}
                        alt={insetFloor.alt}
                        loading="lazy"
                        onError={() => markBroken(insetFloor.src)}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c2410c]">
                      {isPaused ? 'Paused · click for next' : 'Live rotation · next up'}
                    </p>
                    <p className="truncate font-serif text-[18px] text-gunmetal">{insetFloor.label}</p>
                    <p className="truncate text-[12px] text-muted">{insetFloor.detail}</p>
                  </div>
                </button>
              </div>

              {/* Compact guarantee ledger */}
              <div className="mt-4 rounded-xl border border-line bg-mist/70 p-6 transition-colors duration-200 hover:border-yinmn/30">
                <h3 className="font-serif text-[22px] text-gunmetal">Why teams choose Systemagic</h3>
                <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-gunmetal/85">
                  {[
                    '100% on-site manufacturing at our Mandai works — no job-work hand-offs.',
                    'Pantone true-colour matching with spectral colorimetric validation.',
                    'Digital mockups in 24–48 hours and written sign-off before every production run.',
                    '50+ wash durability standard on printed apparel.',
                    '100% B2B GST invoicing with input tax credit.',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c2410c]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats ribbon */}
      <section className="border-b border-line bg-[#fef7f2]">
        <div className="container-page grid grid-cols-2 gap-6 py-11 sm:grid-cols-4">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              data-about-reveal
              data-visible="false"
              style={{ transitionDelay: `${idx * 65}ms` }}
              className="about-reveal border-t-2 border-[#ea580c]/35 pt-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c2410c]"
            >
              <p className="font-serif text-[34px] leading-none tabular-nums text-yinmn sm:text-[44px]">
                <CountUpMetric value={stat.value} active={metricsActive} />
              </p>
              <p className="mt-2 text-[13.5px] text-gunmetal/75">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dossier: Machinery & Compliance */}
      <section className="bg-white">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <div>
              <p className="eyebrow text-[#c2410c]">Operations &amp; compliance</p>
              <h2 className="mt-1.5 font-serif text-[32px] text-gunmetal sm:text-[40px]">
                Mandai works &amp; filings
              </h2>
            </div>

            <div className="inline-flex border border-line bg-mist p-1" role="tablist" aria-label="Dossier view">
              {(
                [
                  ['machinery', 'Machinery'],
                  ['certificates', 'Certificates'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={dossierTab === key}
                  onClick={() => setDossierTab(key)}
                  className={`px-4 py-2 text-[13px] font-semibold transition-colors ${
                    dossierTab === key
                      ? 'bg-yinmn text-white'
                      : 'text-gunmetal/75 hover:text-[#c2410c]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <Reveal>
              {dossierTab === 'machinery' ? (
                <div className="space-y-4">
                  <h3 className="font-serif text-[26px] text-gunmetal">
                    Machinery at our Mandai facility
                  </h3>
                  <ul className="divide-y divide-line border-y border-line text-[15.5px] text-gunmetal/85">
                    {MACHINERY.map((item, i) => (
                      <li key={item} className="flex items-baseline gap-4 py-3.5 transition-colors hover:text-gunmetal">
                        <span className="font-mono text-xs text-[#c2410c]">0{i + 1}</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/capabilities"
                    className="inline-flex items-center gap-2 pt-2 text-[14px] font-semibold text-yinmn transition-all duration-200 hover:gap-3 hover:text-[#c2410c]"
                  >
                    See printing capabilities <span aria-hidden="true">→</span>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="font-serif text-[26px] text-gunmetal">Registrations on file</h3>
                  <ul className="divide-y divide-line border-y border-line text-[15.5px] text-gunmetal/85">
                    {CERTIFICATES.map((item) => (
                      <li key={item} className="flex items-center gap-3 py-3.5">
                        <span aria-hidden="true" className="text-[#c2410c]">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[14px] leading-relaxed text-muted">
                    Certificates are published on the company’s certificate page. Ask our sales desk for copies or the
                    relevant compliance documents with your quotation.
                  </p>
                </div>
              )}
            </Reveal>

            <div className="overflow-hidden rounded-xl border border-line bg-mist">
              <div className="aspect-[16/10] overflow-hidden">
                {!brokenImages['/images/factory/dtf-heatpress.jpg'] ? (
                  <img
                    src="/images/factory/dtf-heatpress.jpg"
                    alt="Industrial DTF heat press station"
                    loading="lazy"
                    onError={() => markBroken('/images/factory/dtf-heatpress.jpg')}
                    className="about-kenburns h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-muted">
                    Heat press preview unavailable
                  </div>
                )}
              </div>
              <p className="border-t border-line bg-white px-5 py-3 text-[13px] text-gunmetal/80">
                Calibrated transfer &amp; finishing stations for short-run and repeat B2B lots.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="border-t border-line bg-mist">
        <div className="container-page py-16 sm:py-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-[#c2410c]">Verified locations</p>
                <h2 className="mt-2 font-serif text-[32px] text-gunmetal sm:text-[40px]">
                  Visit our Pune offices
                </h2>
              </div>
              {COMPANY.offices.length > 1 && (
                <div className="flex gap-2" role="group" aria-label="Highlight office">
                  {COMPANY.offices.map((office, idx) => (
                    <button
                      key={office.name}
                      type="button"
                      onClick={() => setActiveOfficeIdx(idx)}
                      className={`border-b-2 px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                        activeOfficeIdx === idx
                          ? 'border-[#c2410c] text-gunmetal'
                          : 'border-transparent text-gunmetal/65 hover:text-gunmetal'
                      }`}
                    >
                      {office.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {COMPANY.offices.map((office, idx) => {
              const active = idx === activeOfficeIdx;
              return (
                <Reveal key={office.name} className="h-full">
                  <div
                    onMouseEnter={() => setActiveOfficeIdx(idx)}
                    className={`flex h-full flex-col rounded-xl border bg-white p-7 transition-all duration-200 ${
                      active
                        ? 'border-l-4 border-l-[#c2410c] border-line shadow-sm'
                        : 'border-line hover:border-yinmn/40'
                    }`}
                  >
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#c2410c]">
                      {office.role}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[26px] text-gunmetal">{office.name}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-gunmetal/80">{office.address}</p>
                    <p className="mt-4 text-[14.5px]">
                      <span className="text-muted">Direct phone: </span>
                      <a
                        href={`tel:${office.phoneRaw}`}
                        className="font-semibold text-yinmn hover:text-[#c2410c] hover:underline"
                      >
                        {office.phone}
                      </a>
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Systemagic Printers ${office.name} Pune`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md border border-line px-4 py-2 text-[13px] font-medium text-gunmetal transition-colors hover:border-[#c2410c] hover:text-[#c2410c]"
                      >
                        Get directions
                      </a>
                      <a
                        href={`${COMPANY.whatsapp}?text=${encodeURIComponent('Hello Systemagic Printers, I would like to schedule an on-site meeting.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md border border-line px-4 py-2 text-[13px] font-medium text-gunmetal transition-colors hover:border-[#c2410c] hover:text-[#c2410c]"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-3.5">
            <Link to="/contact" className={btnPrimary}>
              Contact our sales desks
            </Link>
            <Link to="/gallery" className={btnSecondary}>
              View the factory gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}