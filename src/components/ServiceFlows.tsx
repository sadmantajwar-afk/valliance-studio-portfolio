import React, { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import {
  ArrowUpRight,
  BellRing,
  Bot,
  CalendarCheck,
  Check,
  CreditCard,
  Cpu,
  Database,
  Eye,
  FileText,
  Globe,
  Heart,
  Infinity as InfinityIcon,
  MessageCircleQuestion,
  MousePointerClick,
  PhoneCall,
  PhoneIncoming,
  Send,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { ALL_SERVICES, formatMoney, isPlaceholderFor, useMarket, type Market } from '../utils/geoPricing';
import { Reveal } from './ui/motion';

type Event = [LucideIcon, string];

// Illustrative "live feed" of what the client's customer does once the service is running (sample events, not stats).
const FEEDS: Record<string, [Event, Event, Event]> = {
  essential: [[Globe, 'New visitor from Google'], [Eye, 'Viewing your services'], [PhoneCall, 'Tapped “Call now”']],
  signature: [[MousePointerClick, 'Visitor on your offer page'], [CalendarCheck, 'Picked Thu, 11:00'], [Database, 'Lead saved to CRM']],
  digital_experience: [[Sparkles, 'Intro animation plays'], [Eye, 'Scrolled the whole story'], [Heart, 'Shared your site']],
  custom_commerce: [[ShoppingBag, 'Browsing new arrivals'], [ShoppingCart, '2 items in cart'], [CreditCard, 'Order paid']],
  ai_chatbot: [[MessageCircleQuestion, '“Are you open Sunday?”'], [Bot, '“Yes, 10–6. Want a slot?”'], [CalendarCheck, 'Call booked: Sun 2pm']],
  workflow_automation: [[FileText, 'Enquiry form submitted'], [Send, 'WhatsApp reply sent instantly'], [BellRing, 'Follow-up scheduled']],
  ai_voice: [[PhoneIncoming, 'Incoming call · 9:42 PM'], [Bot, 'AI picks up, asks about the job'], [CalendarCheck, 'Booked: Tue 3pm']],
  custom_ai: [[Workflow, 'New task enters your system'], [Cpu, 'AI agents split the work'], [InfinityIcon, 'Done. Nobody lifted a finger']],
};

const STEP_MS = 850;
// -1: idle · 0: e1 · 1: e1 + typing · 2: e1 e2 · 3: e1 e2 + typing · 4: success (holds)
const LAST = 4;

const Typing = () => (
  <m.div
    key="typing"
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, transition: { duration: 0.1 } }}
    className="flex w-fit gap-1 rounded-full bg-white/10 px-3 py-2.5"
  >
    {[0, 1, 2].map((i) => (
      <m.span
        key={i}
        className="h-1.5 w-1.5 rounded-full bg-white/70"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
      />
    ))}
  </m.div>
);

const Scene: React.FC<{ feed: [Event, Event, Event]; phase: number; Icon: LucideIcon }> = ({ feed, phase, Icon: IdleIcon }) => {
  const idle = phase < 0;
  const shown = idle ? 0 : phase >= 4 ? 3 : phase >= 2 ? 2 : 1;
  const typing = phase === 1 || phase === 3;
  return (
    <div
      className="relative h-52 overflow-hidden rounded-xl p-4 flex flex-col"
      style={{
        backgroundColor: '#0B0C0F',
        backgroundImage:
          'radial-gradient(ellipse 80% 60% at 85% 110%, rgba(224,26,64,0.35), transparent 70%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 22px 22px, 22px 22px',
      }}
    >
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
        <span className="relative flex h-2 w-2">
          {!idle && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F3264B] opacity-70" />}
          <span className={`relative inline-flex h-2 w-2 rounded-full ${idle ? 'bg-white/30' : 'bg-[#F3264B]'}`} />
        </span>
        {idle ? 'Preview' : 'Live'}
      </div>

      {idle && (
        <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white/80 transition-colors group-hover:border-[#E01A40]">
            <IdleIcon className="h-5 w-5" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
            <span className="hidden [@media(hover:hover)]:inline">Hover to see it work</span>
            <span className="[@media(hover:hover)]:hidden">Tap to see it work</span>
          </span>
        </m.div>
      )}

      <div className="mt-auto flex flex-col gap-2">
        <AnimatePresence initial={false} mode="popLayout">
          {feed.slice(0, shown).map(([Icon, text], i) => {
            const success = i === 2;
            return (
              <m.div
                key={text}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] leading-tight ${
                  success ? 'bg-[#E01A40] text-white font-semibold shadow-[0_0_28px_rgba(224,26,64,0.55)]' : 'bg-white/[0.08] text-white/90'
                }`}
              >
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${success ? 'bg-white/20' : 'bg-white/10'}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1 text-left">{text}</span>
                {success && (
                  <m.span
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 14, delay: 0.15 }}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#E01A40]"
                  >
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </m.span>
                )}
              </m.div>
            );
          })}
          {typing && <Typing />}
        </AnimatePresence>
      </div>
    </div>
  );
};

/** Plays once on hover (mouse) or tap (touch), then holds the result; mouse-out resets. */
const ServiceCard: React.FC<{ service: (typeof ALL_SERVICES)[number]; market: Market }> = ({ service: s, market }) => {
  const [phase, setPhase] = useState(-1);
  const playing = phase >= 0 && phase < LAST;

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setPhase((p) => p + 1), STEP_MS);
    return () => clearTimeout(id);
  }, [phase, playing]);

  const play = () => setPhase(0);
  const feed = FEEDS[s.id];

  return (
    <li
      className="interactive-card group flex h-full flex-col rounded-2xl border p-3 transition-all duration-300 hover:border-[#E01A40]/70 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(224,26,64,0.16)]"
      style={{ borderColor: 'var(--theme-border)', backgroundColor: 'var(--theme-surface-elevated)' }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && play()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setPhase(-1)}
    >
      <a
        href={`/services/${s.slug}`}
        data-cursor="hover"
        onFocus={play}
        // no hover on touch, so the first tap plays the preview and the next one opens the page
        onClick={(e) => {
          if (phase < 0 && !window.matchMedia('(hover: hover)').matches) {
            e.preventDefault();
            play();
          }
        }}
        className="flex h-full flex-col gap-4 rounded-xl focus-visible:outline-2 focus-visible:outline-[#E01A40]"
      >
        <Scene feed={feed} phase={phase} Icon={feed[0][0]} />
        <span className="block px-1 pb-1 space-y-1.5">
          <span className="flex items-start justify-between gap-3">
            <span className="font-display text-base font-extrabold uppercase tracking-tight leading-tight transition-colors group-hover:text-[#E01A40]" style={{ color: 'var(--theme-text-primary)' }}>
              {s.name}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--theme-accent-text)' }} />
          </span>
          <span className="block text-sm leading-snug" style={{ color: 'var(--theme-text-secondary)' }}>
            {s.gain}
          </span>

          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--theme-text-muted)' }}>
            <span style={{ color: 'var(--theme-accent-text)' }}>
              {s.price[market] === null ? 'Custom quote' : `From ${formatMoney(market, s.price[market]!)}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>{s.turnaround}</span>
            {s.price[market] !== null && isPlaceholderFor(s, market) && (
              <span className="rounded border px-1.5 py-0.5 text-[10px]" style={{ borderColor: 'var(--theme-border)' }}>
                Est.
              </span>
            )}
          </span>

          <span className="block space-y-1 pt-1.5">
            {s.features.slice(0, 3).map((f) => (
              <span key={f} className="flex items-start gap-1.5 text-[12px] leading-snug" style={{ color: 'var(--theme-text-secondary)' }}>
                <Check className="mt-0.5 h-3 w-3 shrink-0" style={{ color: 'var(--theme-accent-text)' }} />
                <span className="min-w-0">{f}</span>
              </span>
            ))}
          </span>
        </span>
      </a>
    </li>
  );
};

export const ServiceFlows: React.FC = () => {
  const { market } = useMarket();

  return (
    <section className="px-4 sm:px-6 lg:px-8 pb-24 md:pb-20" aria-labelledby="flows-heading">
      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-8 sm:mb-10">
          <h2 id="flows-heading" className="font-display text-[clamp(1.6rem,4vw,2.6rem)] font-extrabold uppercase tracking-tight leading-none" style={{ color: 'var(--theme-text-primary)' }}>
            Our services
          </h2>
        </Reveal>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ALL_SERVICES.map((s) => (
            <ServiceCard key={s.id} service={s} market={market} />
          ))}
        </ul>
      </div>
    </section>
  );
};
