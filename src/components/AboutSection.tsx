import React, { useState } from 'react';
import { Terminal, User, ArrowUpRight, Copy, Check, Globe } from 'lucide-react';
import { sound } from '../utils/audio';
import { STUDIO_CONFIG, triggerBookingCall } from '../config/studio';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    sound.playClick(800);
    navigator.clipboard.writeText(STUDIO_CONFIG.contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="about"
      className="defer-render relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b transition-colors duration-200"
      style={{
        backgroundColor: 'var(--theme-bg-deep)',
        color: 'var(--theme-text-primary)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto space-y-6">
        <div
          className="p-6 sm:p-10 rounded-3xl border grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          style={{
            backgroundColor: 'var(--theme-surface-card)',
            borderColor: 'var(--theme-border-card)',
          }}
        >
          {/* Founder Photo Placeholder with Ambient Crimson Glow */}
          <div className="lg:col-span-4">
            <div
              className="relative aspect-[4/5] max-w-xs mx-auto rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-6 text-center space-y-3 overflow-hidden"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border-strong)',
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 42%, rgba(224, 26, 64, 0.16), transparent 68%)',
                }}
              />
              <div className="relative w-16 h-16 rounded-full bg-[#E01A40]/15 border border-[#E01A40]/40 flex items-center justify-center">
                <User className="w-8 h-8" style={{ color: 'var(--theme-accent-text)' }} />
              </div>
              <span className="relative font-mono text-xs uppercase tracking-wider font-bold" style={{ color: 'var(--theme-text-primary)' }}>
                [FOUNDER PHOTO PLACEHOLDER]
              </span>
              <p className="relative text-xs leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
                Replace with founder portrait at <code className="font-mono">/images/founder.webp</code>
              </p>
            </div>
          </div>

          {/* Founder Story & Direct Action Buttons */}
          <div className="lg:col-span-8 space-y-5">
            <div
              className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-accent-text)' }}
            >
              <Terminal className="w-4 h-4" />
              <span>ABOUT VALLIANCE STUDIO // FOUNDER STORY</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight" style={{ color: 'var(--theme-text-primary)' }}>
              Built by Engineers Who Care About{' '}
              <span
                className="font-serif-italic font-normal text-[1.12em]"
                style={{ color: 'var(--theme-accent-text)' }}
              >
                revenue, not fluff.
              </span>
            </h2>

            <div className="space-y-3 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
              <p>
                [FOUNDER STORY PLACEHOLDER — Introduce Sadman Tajwar, why you started Valliance Studio after shipping real production platforms like The Featured Magazine and ATROCITY™, and how you work directly with business owners.]
              </p>
              <p>
                [SECOND PARAGRAPH PLACEHOLDER — Add your background, why you focus on US e-commerce stores, restaurants, booking businesses, HVAC companies, and founders, and what working directly with you looks like.]
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              {['E-Commerce', 'Restaurants', 'Booking Businesses', 'HVAC & Trades', 'Startups & Founders'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full border"
                  style={{
                    backgroundColor: 'var(--theme-surface-elevated)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-secondary)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  sound.playChime();
                  triggerBookingCall(onOpenContact);
                }}
                className="btn-tactile inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-bold"
              >
                <span>Book a free 15-min call</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-tactile inline-flex items-center gap-2 min-h-[46px] px-5 py-3 rounded-full border font-mono text-xs sm:text-sm transition-colors hover:border-[#E01A40]"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text-primary)',
                }}
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-[#F3264B]" />}
                <span>{copied ? 'Email copied' : 'Copy email'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Inverse Dark Production Stack & Verified Links Bento */}
        <div
          className="p-6 sm:p-8 rounded-3xl border grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          style={{
            backgroundColor: '#0C0D10',
            borderColor: 'rgba(255, 255, 255, 0.12)',
            color: '#F5F3ED',
          }}
        >
          <div className="lg:col-span-5 space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#FF4D6D] block">
              PRODUCTION INFRASTRUCTURE // LIVE STACK
            </span>
            <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-[#F5F3ED]">
              Engineered Direct — Zero Agency Overhead
            </h3>
            <p className="text-sm leading-relaxed text-[#CFC8BA]">
              You work directly with the builder—from wireframes and fast edge deployment to live AI voice &amp; booking workflows.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            {[
              { title: 'Next.js & React Storefronts', desc: 'Mobile-first storefronts built for fast checkout & Meta Pixel tracking' },
              { title: 'Cloudflare Edge & Workers', desc: 'Global edge hosting with fast mobile LCP and zero server maintenance' },
              { title: '24/7 AI Voice & Booking Bots', desc: 'Phone receptionists synced with Google Calendar, Cal.com & WhatsApp' },
              { title: 'Live Shipped Domains', desc: 'thefeaturedmag.com · getatrocity.com' },
            ].map((item) => (
              <div
                key={item.title}
                className="interactive-card p-4 rounded-2xl border space-y-1 transition-all hover:border-[#FF4D6D]/60 hover:-translate-y-0.5"
                style={{
                  backgroundColor: '#15161B',
                  borderColor: 'rgba(255, 255, 255, 0.1)',
                }}
              >
                <div className="flex items-center gap-2 font-mono font-bold text-xs uppercase text-[#F5F3ED]">
                  <Globe className="w-3.5 h-3.5 text-[#FF4D6D] shrink-0" />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs leading-relaxed text-[#CFC8BA]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
