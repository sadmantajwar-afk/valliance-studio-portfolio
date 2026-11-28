import React, { useState } from 'react';
import { Plus, Minus, Terminal, ArrowUpRight } from 'lucide-react';
import { sound } from '../utils/audio';
import { getWhatsAppUrl } from '../config/studio';
import { formatMoney, useMarket, usePriceOf, OPTIONAL_MAINTENANCE } from '../utils/geoPricing';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const whatsappUrl = getWhatsAppUrl();
  const { market } = useMarket();
  const priceOf = usePriceOf();

  const faqs = [
    {
      question: 'What is the turnaround time for a website or AI agent?',
      answer:
        `Essential websites (${priceOf('essential')}+) launch in 5–7 days. Signature websites (${priceOf('signature')}+), custom e-commerce storefronts, and 24/7 AI voice/booking integrations typically ship in 2–5 weeks depending on scope and third-party API approvals.`,
    },
    {
      question: 'What if I am not sure whether I need a website, store, or AI agent first?',
      answer:
        'Book a free 15-minute scope call or send a brief. We will recommend the smallest build that moves revenue first, confirm a fixed price upfront, and break out optional add-ons separately—with zero obligation.',
    },
    {
      question: 'How many revisions are included?',
      answer:
        'Essential includes 2 structured revision rounds; Signature and Digital Experience include 3 structured revision rounds at design and staging checkpoints before live launch so every detail matches your brand.',
    },
    {
      question: 'What are your payment terms?',
      answer:
        'We work on a 50/50 milestone schedule: 50% upfront deposit to reserve your build sprint and start Discovery & Design, and the remaining 50% upon final approval right before custom domain launch and full code handover.',
    },
    {
      question: 'How do hosting, domains, and AI API costs work?',
      answer:
        'We deploy on fast edge infrastructure like Cloudflare Workers or Vercel (or your existing host). You own and pay for your own domain, hosting, and AI/voice API usage (e.g. OpenAI, Twilio, Cal.com) directly—meaning 100% code and account ownership with zero agency markups.',
    },
    {
      question: 'Is monthly maintenance mandatory?',
      answer:
        `No. Our Optional Monthly Care Plan (placeholder from ${formatMoney(market, OPTIONAL_MAINTENANCE.price[market])}/mo) defaults to unselected and is completely optional. You receive full source code and handover notes at launch.`,
    },
  ];

  return (
    <section
      id="faq"
      className="defer-render relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-200"
      style={{
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-text-primary)',
      }}
    >
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2 text-center">
          <div
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold"
            style={{ color: 'var(--theme-accent-text)' }}
          >
            <Terminal className="w-4 h-4" />
            <span>FAQ // TIMELINES, REVISIONS, TERMS &amp; HOSTING</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight" style={{ color: 'var(--theme-text-primary)' }}>
            Common{' '}
            <span
              className="font-serif-italic font-normal text-[1.12em]"
              style={{ color: 'var(--theme-accent-text)' }}
            >
              questions.
            </span>
          </h2>
        </div>

        <div className="divide-y border-y" style={{ borderColor: 'var(--theme-border)' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick(600);
                    setOpenIndex(isOpen ? null : idx);
                  }}
                  className="btn-tactile w-full min-h-[44px] flex items-center justify-between gap-4 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-bold text-base sm:text-lg transition-colors group-hover:text-[#E01A40]" style={{ color: 'var(--theme-text-primary)' }}>
                    {faq.question}
                  </span>
                  <span
                    className="w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 group-hover:border-[#E01A40] group-hover:text-[#E01A40] group-hover:bg-[#E01A40]/10"
                    style={{
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text-primary)',
                    }}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="text-sm sm:text-base leading-relaxed pt-3 pr-8" style={{ color: 'var(--theme-text-secondary)' }}>
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-mono" style={{ color: 'var(--theme-text-muted)' }}>
          <span>Still have a question before booking?</span>
          <a
            href={whatsappUrl || '#contact'}
            target={whatsappUrl ? '_blank' : undefined}
            rel={whatsappUrl ? 'noopener noreferrer' : undefined}
            onClick={() => sound.playClick(700)}
            className="inline-flex min-h-[24px] items-center gap-1.5 font-bold hover:underline underline-offset-4"
            style={{ color: 'var(--theme-accent-text)' }}
          >
            <span>{whatsappUrl ? 'Message us on WhatsApp' : 'Ask via brief or book a 15-min call'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
