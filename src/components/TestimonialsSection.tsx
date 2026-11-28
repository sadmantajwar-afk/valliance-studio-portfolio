import React from 'react';
import { Quote, Terminal, ArrowUpRight } from 'lucide-react';
import { sound } from '../utils/audio';

export const TestimonialsSection: React.FC = () => {
  const placeholders = [
    {
      id: '01',
      sector: 'Editorial Platform',
      quote: '[CLIENT QUOTE PLACEHOLDER 1 — Insert real feedback from a client on turnaround speed, communication, and launch quality.]',
      name: '[CLIENT NAME PLACEHOLDER 1]',
      role: '[BUSINESS / ROLE — e.g. Founder, Featured Magazine]',
    },
    {
      id: '02',
      sector: 'E-Commerce Brand',
      quote: '[CLIENT QUOTE PLACEHOLDER 2 — Insert real feedback from an e-commerce or service client on storefront UX or sales flow.]',
      name: '[CLIENT NAME PLACEHOLDER 2]',
      role: '[BUSINESS / ROLE — e.g. Founder, ATROCITY™]',
    },
    {
      id: '03',
      sector: 'Service & Automation',
      quote: '[CLIENT QUOTE PLACEHOLDER 3 — Insert real client testimonial for AI voice/booking automation or website redesign.]',
      name: '[CLIENT NAME PLACEHOLDER 3]',
      role: '[BUSINESS / ROLE — e.g. Owner, US Service Business]',
    },
  ];

  return (
    <section
      id="testimonials"
      className="defer-render relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b transition-colors duration-200"
      style={{
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-text-primary)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="space-y-2">
            <div
              className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-accent-text)' }}
            >
              <Terminal className="w-4 h-4" />
              <span>CLIENT TESTIMONIALS // PLACEHOLDER SLOTS</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight" style={{ color: 'var(--theme-text-primary)' }}>
              Words{' '}
              <span
                className="font-serif-italic font-normal text-[1.14em]"
                style={{ color: 'var(--theme-accent-text)' }}
              >
                from clients.
              </span>
            </h2>
          </div>
          <span
            className="font-mono text-xs px-3 py-1 rounded-full border self-start sm:self-auto"
            style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}
          >
            Placeholders — awaiting real quotes
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {placeholders.map((item) => (
            <blockquote
              key={item.id}
              className="interactive-card p-6 rounded-2xl border flex flex-col justify-between space-y-5 transition-all hover:border-[#E01A40]/70 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(224,26,64,0.14)]"
              style={{
                backgroundColor: 'var(--theme-surface-card)',
                borderColor: 'var(--theme-border-card)',
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Quote className="w-5 h-5" style={{ color: 'var(--theme-accent-text)' }} />
                  <span
                    className="font-mono text-[10px] uppercase px-2.5 py-0.5 rounded-full border"
                    style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}
                  >
                    {item.sector}
                  </span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                  <span className="font-serif-italic text-lg mr-0.5" style={{ color: 'var(--theme-accent-text)' }}>
                    “
                  </span>
                  {item.quote}
                  <span className="font-serif-italic text-lg ml-0.5" style={{ color: 'var(--theme-accent-text)' }}>
                    ”
                  </span>
                </p>
              </div>

              <footer className="pt-3 border-t space-y-0.5" style={{ borderColor: 'var(--theme-border)' }}>
                <div className="font-display font-bold text-sm uppercase" style={{ color: 'var(--theme-text-primary)' }}>
                  {item.name}
                </div>
                <div className="font-mono text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                  {item.role}
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-mono" style={{ color: 'var(--theme-text-muted)' }}>
          <span>Looking to launch your next website, store, or AI phone receptionist?</span>
          <a
            href="/contact"
            onClick={() => sound.playClick(700)}
            className="inline-flex min-h-[24px] items-center gap-1.5 font-bold hover:underline underline-offset-4"
            style={{ color: 'var(--theme-accent-text)' }}
          >
            <span>Start your project brief</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
