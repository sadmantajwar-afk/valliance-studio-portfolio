import React from 'react';
import { m } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, Clock, FileText, Layers, RefreshCw } from 'lucide-react';
import { sound } from '../utils/audio';
import { ALL_SERVICES, AI_SERVICES, useMarket, type AiServicePackage, type WebsitePackage } from '../utils/geoPricing';
import { ProcessSection } from './ProcessSection';
import { Magnetic, SpotlightCard, TextReveal } from './ui/motion';

type Service = WebsitePackage | AiServicePackage;

const isAi = (svc: Service): svc is AiServicePackage => AI_SERVICES.some((a) => a.id === svc.id);

function usePriceLabel() {
  const { market, currencySymbol } = useMarket();
  return (svc: Service) => {
    const price = svc.price[market];
    if (price == null) return 'Custom quote';
    return `From ${currencySymbol}${price.toLocaleString('en-US')}${isAi(svc) ? ' setup' : ''}`;
  };
}

/** Compact card linking to one service's page. */
const ServiceLinkCard: React.FC<{ svc: Service; priceLabel: string }> = ({ svc, priceLabel }) => (
  <SpotlightCard className="h-full p-5 sm:p-6">
    <a href={`/services/${svc.slug}`} className="flex h-full flex-col gap-3 after:absolute after:inset-0" data-cursor="hover">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--theme-text-muted)' }}>
        {isAi(svc) ? 'AI & Automation' : 'Websites & Commerce'}
      </span>
      <span className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight leading-tight" style={{ color: 'var(--theme-text-primary)' }}>
        {svc.name}
      </span>
      <span className="text-sm font-light leading-snug flex-1" style={{ color: 'var(--theme-text-secondary)' }}>
        {svc.tagline}
      </span>
      <span className="flex items-center justify-between pt-3 border-t font-mono text-xs uppercase tracking-wider" style={{ borderColor: 'var(--theme-border)' }}>
        <span style={{ color: 'var(--theme-accent-text)' }}>{priceLabel}</span>
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--theme-text-primary)' }} />
      </span>
    </a>
  </SpotlightCard>
);

/** Grid of every service, each linking to /services/<slug>. */
export const ServicesIndex: React.FC = () => {
  const priceLabel = usePriceLabel();
  return (
    <section className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b" style={{ borderColor: 'var(--theme-border)' }}>
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto space-y-8">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--theme-accent-text)' }}>
            // All services
          </span>
          <h1 className="mt-3 font-display text-[clamp(1.8rem,4vw,3rem)] font-extrabold uppercase tracking-tight leading-[0.95]" style={{ color: 'var(--theme-text-primary)' }}>
            Pick what you need.
          </h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ALL_SERVICES.map((svc, i) => (
            <m.div
              key={svc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
            >
              <ServiceLinkCard svc={svc} priceLabel={priceLabel(svc)} />
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ServicePage: React.FC<{ serviceId: string; onOpenContact: () => void }> = ({ serviceId, onOpenContact }) => {
  const { market } = useMarket();
  const priceLabel = usePriceLabel();
  const svc = ALL_SERVICES.find((s) => s.id === serviceId);
  if (!svc) return null;

  const facts = isAi(svc)
    ? [
        { Icon: Clock, label: 'Turnaround', value: svc.turnaround },
        { Icon: FileText, label: 'Pricing', value: svc.feeType === 'setup' ? 'One-time setup fee' : 'Scoped quote' },
      ]
    : [
        { Icon: Clock, label: 'Turnaround', value: svc.turnaround },
        { Icon: Layers, label: 'Scope', value: svc.pages },
        { Icon: RefreshCw, label: 'Revisions', value: svc.revisions },
      ];

  const scopeNote =
    (!isAi(svc) && svc.scopeNote) ||
    (svc.isPlaceholderPrice ? 'Starting estimate — final fixed quote confirmed on a free 15-min scope call.' : null);

  const startProject = () => {
    sound.playChime();
    window.dispatchEvent(
      new CustomEvent('setInquiryPreset', { detail: { serviceId: svc.id, market, focusForm: true } })
    );
    onOpenContact();
  };

  const others = ALL_SERVICES.filter((s) => s.id !== svc.id);

  return (
    <>
      <section className="relative py-10 sm:py-16 px-4 sm:px-6 lg:px-8 border-b overflow-hidden" style={{ borderColor: 'var(--theme-border)' }}>
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 50% 60% at 80% 20%, rgba(224,26,64,0.12), transparent 70%)' }}
        />
        <div className="relative max-w-7xl 2xl:max-w-[1536px] mx-auto">
          <a
            href="/services"
            className="inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-wider hover:text-[#FF4D6D] transition-colors"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All services
          </a>

          <div className="mt-4 grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-12 items-start">
            <div className="space-y-5 min-w-0">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--theme-accent-text)' }}>
                // {isAi(svc) ? 'AI & Automation' : 'Websites & Commerce'}
              </span>
              <h1 className="font-display font-extrabold text-[clamp(1.85rem,8vw,4.6rem)] uppercase tracking-tight leading-[0.95] break-words" style={{ color: 'var(--theme-text-primary)' }}>
                <TextReveal key={svc.id} text={svc.name} />
              </h1>
              <p className="font-space text-lg sm:text-xl leading-snug max-w-xl" style={{ color: 'var(--theme-text-secondary)' }}>
                {svc.tagline}
              </p>

              <ul className="space-y-3 pt-2">
                {svc.features.map((f, i) => (
                  <m.li
                    key={f}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.07, ease: [0.23, 1, 0.32, 1], duration: 0.5 }}
                    className="flex items-start gap-3 text-base"
                    style={{ color: 'var(--theme-text-primary)' }}
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E01A40]/15 text-[#FF4D6D]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {f}
                  </m.li>
                ))}
              </ul>
            </div>

            {/* price card */}
            <m.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, ease: [0.23, 1, 0.32, 1], duration: 0.6 }}
              className="rounded-3xl border p-6 sm:p-8 space-y-6 lg:sticky lg:top-28"
              style={{ backgroundColor: 'var(--theme-surface-card)', borderColor: 'var(--theme-border-card)' }}
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--theme-text-muted)' }}>
                  Investment
                </p>
                <p className="mt-1 font-display text-[clamp(2rem,5vw,2.8rem)] font-extrabold" style={{ color: 'var(--theme-accent-text)' }}>
                  {priceLabel(svc)}
                </p>
                {scopeNote && (
                  <p className="mt-1 text-xs font-mono leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
                    {scopeNote}
                  </p>
                )}
              </div>

              <dl className="grid grid-cols-1 gap-3">
                {facts.map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl border px-4 py-3" style={{ borderColor: 'var(--theme-border)' }}>
                    <Icon className="h-4 w-4 shrink-0 text-[#FF4D6D]" />
                    <dt className="font-mono text-[11px] uppercase tracking-wider w-24 shrink-0" style={{ color: 'var(--theme-text-muted)' }}>
                      {label}
                    </dt>
                    <dd className="text-sm font-medium" style={{ color: 'var(--theme-text-primary)' }}>
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="space-y-3">
                <Magnetic className="block">
                  <button
                    type="button"
                    onClick={startProject}
                    className="btn-tactile w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono font-bold text-sm uppercase tracking-wider transition-all hover:shadow-[0_0_30px_rgba(224,26,64,0.5)]"
                    data-cursor="hover"
                  >
                    {svc.ctaText} <ArrowUpRight className="h-4 w-4" />
                  </button>
                </Magnetic>
                <a
                  href="/pricing"
                  className="btn-tactile w-full inline-flex items-center justify-center min-h-[48px] rounded-full border font-mono text-xs uppercase tracking-wider transition-colors hover:border-[#E01A40]"
                  style={{ borderColor: 'var(--theme-border-strong)', color: 'var(--theme-text-primary)' }}
                >
                  Compare all prices
                </a>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      <ProcessSection onOpenContact={onOpenContact} />

      <section className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto space-y-8">
          <h2 className="font-display text-[clamp(1.6rem,3.5vw,2.6rem)] font-extrabold uppercase tracking-tight" style={{ color: 'var(--theme-text-primary)' }}>
            Other services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {others.map((o) => (
              <ServiceLinkCard key={o.id} svc={o} priceLabel={priceLabel(o)} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
