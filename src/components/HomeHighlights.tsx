import React from 'react';
import { m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Magnetic, Reveal, SpotlightCard } from './ui/motion';

const cardText = {
  kicker: 'font-mono text-[11px] uppercase tracking-[0.2em]',
  title: 'font-display text-2xl sm:text-[1.7rem] font-extrabold tracking-tight uppercase leading-none',
};

const CardLink: React.FC<{ href: string; label: string }> = ({ href, label }) => (
  <a
    href={href}
    className="inline-flex items-center gap-1.5 min-h-[44px] font-mono text-xs uppercase tracking-wider after:absolute after:inset-0 after:z-20"
    style={{ color: 'var(--theme-accent-text)' }}
    data-cursor="hover"
  >
    {label}
    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </a>
);

/** Browser window whose layout blocks rebuild on hover. */
const BrowserGraphic = () => (
  <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--theme-border-strong)', backgroundColor: 'var(--theme-bg-deep)' }}>
    <div className="flex items-center gap-1.5 px-3 py-2 border-b" style={{ borderColor: 'var(--theme-border)' }}>
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
        <span key={c} className="h-2 w-2 rounded-full" style={{ backgroundColor: c }} />
      ))}
      <span className="ml-2 h-2 flex-1 rounded-full" style={{ backgroundColor: 'var(--theme-surface-accent)' }} />
    </div>
    <div className="grid grid-cols-3 gap-2 p-3">
      {[
        'col-span-3 h-10 bg-gradient-to-r from-[#E01A40]/70 to-[#FF4D6D]/30',
        'col-span-2 h-14',
        'h-14',
        'h-8',
        'h-8',
        'h-8',
      ].map((cls, i) => (
        <m.div
          key={i}
          className={`rounded-md ${cls}`}
          style={i ? { backgroundColor: 'var(--theme-surface-accent)' } : undefined}
          variants={{ rest: { opacity: 1, y: 0 }, hover: { opacity: [0, 1], y: [10, 0] } }}
          transition={{ duration: 0.45, delay: i * 0.06 }}
        />
      ))}
    </div>
  </div>
);

const WaveGraphic = () => (
  <div className="flex h-20 items-center justify-center gap-1">
    {Array.from({ length: 32 }, (_, i) => (
      <m.span
        key={i}
        className="w-1 rounded-full bg-gradient-to-t from-[#E01A40] to-[#FF4D6D]"
        style={{ height: `${25 + 75 * Math.abs(Math.sin(i * 0.55))}%` }}
        animate={{ scaleY: [0.3, 1, 0.5, 0.9, 0.3] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.04, ease: 'easeInOut' }}
      />
    ))}
  </div>
);

/** Fanned project thumbnails that spread on hover. */
const StackGraphic = () => {
  const shots = PROJECTS.slice(0, 3);
  return (
    <div className="relative h-36 sm:h-40">
      {shots.map((p, i) => (
        <m.img
          key={p.id}
          src={p.image400 ?? p.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute left-1/2 top-1/2 h-28 w-44 sm:h-32 sm:w-52 rounded-xl border object-cover shadow-xl"
          style={{ borderColor: 'var(--theme-border-strong)', objectPosition: p.imagePosition, x: '-50%', y: '-50%', zIndex: i }}
          variants={{
            rest: { rotate: (i - 1) * 6, translateX: (i - 1) * 18 },
            hover: { rotate: (i - 1) * 12, translateX: (i - 1) * 64, translateY: i === 1 ? -8 : 0 },
          }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        />
      ))}
    </div>
  );
};

const StepsGraphic = () => (
  <div className="relative flex items-center justify-between px-2 py-6">
    <div className="absolute left-4 right-4 top-1/2 h-px" style={{ backgroundColor: 'var(--theme-border-strong)' }} />
    <m.span
      className="absolute top-1/2 h-2.5 w-2.5 -mt-[5px] rounded-full bg-[#F3264B] shadow-[0_0_14px_rgba(243,38,75,0.8)]"
      animate={{ left: ['4%', '94%'] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' }}
    />
    {['Call', 'Scope', 'Build', 'Launch'].map((s, i) => (
      <div key={s} className="relative z-10 flex flex-col items-center gap-2">
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs font-bold"
          style={{ backgroundColor: 'var(--theme-surface-elevated)', borderColor: 'var(--theme-border-strong)', color: 'var(--theme-text-primary)' }}
        >
          0{i + 1}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--theme-text-muted)' }}>
          {s}
        </span>
      </div>
    ))}
  </div>
);

export const HomeHighlights: React.FC = () => (
  <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto">
      <Reveal className="mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className={cardText.kicker} style={{ color: 'var(--theme-accent-text)' }}>
            // What we do
          </span>
          <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.6rem)] font-extrabold uppercase tracking-tight leading-[0.95]" style={{ color: 'var(--theme-text-primary)' }}>
            Pick a door.
          </h2>
        </div>
        <p className="max-w-sm text-base font-light" style={{ color: 'var(--theme-text-secondary)' }}>
          Everything you need to launch, automate, and answer every lead — explore each part on its own page.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">
        <Reveal className="md:col-span-4">
          <SpotlightCard className="h-full p-6 sm:p-8">
            <div className="grid sm:grid-cols-2 gap-6 items-center h-full">
              <div className="space-y-3">
                <span className={cardText.kicker} style={{ color: 'var(--theme-text-muted)' }}>01 · Websites &amp; Stores</span>
                <h3 className={cardText.title} style={{ color: 'var(--theme-text-primary)' }}>From $500.<br />Live in a week.</h3>
                <p className="text-sm font-light" style={{ color: 'var(--theme-text-secondary)' }}>
                  Fast, conversion-first sites and custom e-commerce. Fixed price, USD or GBP.
                </p>
                <CardLink href="/pricing" label="See pricing" />
              </div>
              <BrowserGraphic />
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.08}>
          <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col">
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className={cardText.kicker} style={{ color: 'var(--theme-text-muted)' }}>02 · AI Voice</span>
                <h3 className={cardText.title} style={{ color: 'var(--theme-text-primary)' }}>Never miss a call.</h3>
              </div>
              <WaveGraphic />
              <CardLink href="/services" label="Explore services" />
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-3" delay={0.04}>
          <SpotlightCard className="h-full p-6 sm:p-8">
            <div className="space-y-4">
              <span className={cardText.kicker} style={{ color: 'var(--theme-text-muted)' }}>03 · Selected Work</span>
              <h3 className={cardText.title} style={{ color: 'var(--theme-text-primary)' }}>Built, shipped, live.</h3>
              <StackGraphic />
              <CardLink href="/work" label="View case studies" />
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-3" delay={0.1}>
          <SpotlightCard className="h-full p-6 sm:p-8">
            <div className="space-y-4">
              <span className={cardText.kicker} style={{ color: 'var(--theme-text-muted)' }}>04 · The Studio</span>
              <h3 className={cardText.title} style={{ color: 'var(--theme-text-primary)' }}>Four steps. Zero guesswork.</h3>
              <StepsGraphic />
              <CardLink href="/about" label="Meet the studio" />
            </div>
          </SpotlightCard>
        </Reveal>
      </div>

      {/* closing CTA band */}
      <Reveal className="mt-5">
        <div
          className="relative overflow-hidden rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6"
          style={{ background: 'linear-gradient(120deg, #B80024 0%, #E01A40 45%, #FF4D6D 100%)' }}
        >
          <m.div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20"
            animate={{ scale: [1, 1.15, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <h2 className="relative font-display text-[clamp(1.8rem,4.5vw,3.2rem)] font-extrabold uppercase tracking-tight leading-[0.95] text-white">
            Ready to launch?
          </h2>
          <Magnetic className="relative inline-block">
            <a
              href="/contact"
              className="btn-tactile inline-flex items-center gap-2 min-h-[52px] px-7 rounded-full bg-white text-[#08090B] font-mono font-bold text-sm uppercase tracking-wider hover:shadow-[0_0_30px_rgba(255,255,255,0.45)] transition-shadow"
              data-cursor="hover"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </a>
          </Magnetic>
        </div>
      </Reveal>
    </div>
  </section>
);
