import React from 'react';
import { m } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import { sound } from '../utils/audio';
import { useTheme } from '../utils/theme';
import { triggerBookingCall } from '../config/studio';
import { GrowthChart } from './GrowthChart';
import { Magnetic, TextReveal } from './ui/motion';

interface HeroProps {
  onOpenContact: () => void;
}

const FACTS = [
  { value: 'From $500', label: 'Essential Websites', accent: true },
  { value: '5–7 Days', label: 'Fast Launch Window' },
  { value: '24/7 AI', label: 'Voice & Booking Bots', accent: true },
  { value: '50 / 50', label: 'Milestone Terms' },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const, delay },
});

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const { isDark } = useTheme();

  return (
    <section
      className="relative min-h-fit lg:min-h-[88svh] flex items-center pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden transition-colors duration-200"
      style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-text-primary)' }}
    >
      {/* grid + ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse 60% 50% at 70% 40%, rgba(224, 26, 64, ${isDark ? 0.14 : 0.08}), transparent 70%), linear-gradient(to right, var(--theme-grid-lines) 1px, transparent 1px), linear-gradient(to bottom, var(--theme-grid-lines) 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 4rem 4rem, 4rem 4rem',
          maskImage: 'linear-gradient(to bottom, black 70%, transparent)',
        }}
      />

      <div className="relative z-10 max-w-7xl 2xl:max-w-[1536px] mx-auto w-full grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-6 items-center">
        <div className="space-y-6">
          <m.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border"
            style={{ backgroundColor: 'var(--theme-surface-elevated)', borderColor: 'var(--theme-border)' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F3264B] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F3264B]" />
            </span>
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase" style={{ color: 'var(--theme-accent-text)' }}>
              Open for new builds
            </span>
          </m.div>

          <h1 className="font-display font-extrabold text-[clamp(2.4rem,7vw,5.6rem)] tracking-tight leading-[0.94] uppercase">
            <TextReveal text="Websites. Automation." />
            <br />
            <TextReveal
              text="AI Voice Agents."
              delay={0.25}
              wordClassName="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4D6D] via-[#F3264B] to-[#9E9587]"
            />
          </h1>

          <m.p
            {...fadeUp(0.5)}
            className="font-space text-lg sm:text-[1.35rem] font-medium leading-snug tracking-tight max-w-xl"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            The digital infrastructure modern businesses run on — built fast, fixed price, fully yours.
          </m.p>

          <m.div {...fadeUp(0.65)} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <Magnetic className="block sm:inline-block">
              <button
                type="button"
                onClick={() => {
                  sound.playChime();
                  triggerBookingCall(onOpenContact);
                }}
                className="btn-tactile group inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono font-bold text-sm uppercase tracking-wider rounded-full transition-all duration-200 hover:shadow-[0_0_32px_rgba(224,26,64,0.5)] w-full sm:w-auto"
                data-cursor="hover"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>Book a free 15-min call</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>

            <a
              href="/pricing"
              onClick={() => sound.playClick(600)}
              className="btn-tactile group inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full border font-mono text-sm uppercase tracking-wider transition-colors hover:border-[#E01A40]"
              style={{ backgroundColor: 'var(--theme-surface-elevated)', borderColor: 'var(--theme-border-strong)', color: 'var(--theme-text-primary)' }}
              data-cursor="hover"
            >
              <span>See pricing</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" style={{ color: 'var(--theme-accent-text)' }} />
            </a>
          </m.div>

          <m.dl
            {...fadeUp(0.8)}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            {FACTS.map((f) => (
              <div key={f.label} className="space-y-0.5">
                <dt className="sr-only">{f.label}</dt>
                <dd
                  className="font-display text-xl sm:text-2xl font-bold"
                  style={{ color: f.accent ? 'var(--theme-accent-text)' : 'var(--theme-text-primary)' }}
                >
                  {f.value}
                </dd>
                <dd aria-hidden="true" className="font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--theme-text-muted)' }}>
                  {f.label}
                </dd>
              </div>
            ))}
          </m.dl>
        </div>

        <m.div {...fadeUp(0.4)} className="w-full max-w-[560px] mx-auto lg:mr-0">
          <GrowthChart />
        </m.div>
      </div>
    </section>
  );
};
