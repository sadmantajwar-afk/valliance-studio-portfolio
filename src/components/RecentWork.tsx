import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Reveal } from './ui/motion';

const arrowBtn =
  'hidden sm:flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:border-[#E01A40] hover:text-[#E01A40] disabled:opacity-35 disabled:hover:border-inherit disabled:hover:text-inherit';

export const RecentWork: React.FC = () => {
  const strip = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = strip.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 1);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [sync]);

  // one card per press, measured from the live layout so it stays exact at every breakpoint
  const nudge = (dir: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    const [first, second] = el.children as unknown as HTMLElement[];
    const step = second ? second.offsetLeft - first.offsetLeft : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
  <section className="px-4 sm:px-6 lg:px-8 pb-24 md:pb-20" aria-labelledby="recent-work-heading">
    <div className="max-w-7xl mx-auto">
      <Reveal className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
        <h2 id="recent-work-heading" className="font-display text-[clamp(1.6rem,4vw,2.6rem)] font-extrabold uppercase tracking-tight leading-none" style={{ color: 'var(--theme-text-primary)' }}>
          Recent work
        </h2>
        <div className="flex items-center gap-2 shrink-0">
          <button type="button" onClick={() => nudge(-1)} disabled={atStart} aria-label="Previous projects" className={arrowBtn} style={{ borderColor: 'var(--theme-border-strong)', color: 'var(--theme-text-primary)' }}>
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => nudge(1)} disabled={atEnd} aria-label="Next projects" className={arrowBtn} style={{ borderColor: 'var(--theme-border-strong)', color: 'var(--theme-text-primary)' }}>
            <ArrowRight className="h-4 w-4" />
          </button>
          <a href="/work" className="ml-2 inline-flex items-center gap-1 min-h-[44px] font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--theme-accent-text)' }}>
            View all <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </Reveal>

      {/* user-driven strip: swipe on phones, trackpad / arrows on desktop; cards snap into place.
          Negative margins bleed past the container so cards run off-screen, while the padding keeps
          the first card flush with the heading above it. */}
      <ul
        ref={strip}
        onScroll={sync}
        className="-mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 scroll-px-4 sm:scroll-px-6 lg:scroll-px-8 flex gap-4 overflow-x-auto snap-x snap-mandatory overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PROJECTS.map((p) => {
          return (
            <li key={p.id} className="snap-start w-[78vw] max-w-[340px] sm:w-[360px] sm:max-w-none shrink-0">
              <a
                href="/work"
                className="group block interactive-card p-2 rounded-2xl border transition-all duration-300 hover:border-[#E01A40]/70 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(224,26,64,0.16)]"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                }}
                data-cursor="hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border" style={{ borderColor: 'var(--theme-border)', backgroundColor: 'var(--theme-bg-deep)' }}>
                  <img
                    src={p.image640 ?? p.image}
                    srcSet={p.image400 && p.image800 ? `${p.image400} 400w, ${p.image640 ?? p.image} 640w, ${p.image800} 800w` : undefined}
                    sizes="360px"
                    alt={`${p.title} — ${p.tagline}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ objectPosition: p.imagePosition }}
                  />
                  {p.isStudioConcept && (
                    <span className="absolute left-3 top-3 rounded-full bg-black/60 backdrop-blur px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90">
                      Studio concept
                    </span>
                  )}
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#E01A40] text-white opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3 px-1">
                  <span className="font-display text-lg font-extrabold uppercase tracking-tight transition-colors group-hover:text-[#E01A40]" style={{ color: 'var(--theme-text-primary)' }}>
                    {p.title}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider shrink-0" style={{ color: 'var(--theme-text-muted)' }}>
                    {p.category}
                  </span>
                </div>
                <p className="mt-1 px-1 text-sm leading-snug" style={{ color: 'var(--theme-text-secondary)' }}>
                  {p.tagline}
                </p>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
  );
};
