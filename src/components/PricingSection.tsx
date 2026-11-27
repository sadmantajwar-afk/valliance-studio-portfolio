import React, { useState } from 'react';
import {
  Terminal,
  Check,
  ArrowUpRight,
  Sparkles,
  Bot,
  Zap,
  PhoneCall,
  ShieldCheck,
  Globe2,
  CheckCircle2,
  ChevronDown,
  Calendar
} from 'lucide-react';
import { sound } from '../utils/audio';
import { useMarket, Market, MARKETS } from '../utils/geoPricing';
import { useTheme } from '../utils/theme';
import { triggerBookingCall } from '../config/studio';

interface PricingSectionProps {
  onOpenContact: (preset?: { service?: string; budget?: string }) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenContact }) => {
  const {
    market,
    setMarket,
    currencySymbol,
    currencyCode,
    websitePackages,
    aiServices,
    maintenancePlan,
  } = useMarket();

  const { isDark } = useTheme();

  const [activeTab, setActiveTab] = useState<'all' | 'websites' | 'automation'>('all');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('signature');
  const [showCareDetails, setShowCareDetails] = useState<boolean>(false);

  React.useEffect(() => {
    const handleServiceChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ serviceId: string }>;
      if (customEvent.detail?.serviceId) {
        setSelectedServiceId(customEvent.detail.serviceId);
      }
    };
    window.addEventListener('inquiryServiceChanged', handleServiceChange);
    return () => window.removeEventListener('inquiryServiceChanged', handleServiceChange);
  }, []);

  const handleSelectPackage = (serviceId: string, serviceName: string, startingPrice: string) => {
    sound.playClick(800);
    setSelectedServiceId(serviceId);

    const numeric = parseInt(startingPrice.replace(/[^0-9]/g, ''), 10);
    const budgetEstimate =
      Number.isNaN(numeric) || startingPrice.toLowerCase().includes('quote')
        ? 'Custom Budget'
        : numeric <= 550
        ? market === 'UK'
          ? '£280 – £600'
          : '$350 – $900'
        : numeric <= 1000
        ? market === 'UK'
          ? '£600 – £1,200'
          : '$900 – $1,800'
        : market === 'UK'
        ? '£1,200 – £2,500'
        : '$1,800 – $3,500';

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('setInquiryPreset', {
          detail: {
            serviceId,
            service: serviceName,
            budget: budgetEstimate,
            market,
          },
        })
      );
    }
    onOpenContact({ service: serviceName, budget: budgetEstimate });
  };

  return (
    <section
      id="pricing"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b transition-colors duration-200 overflow-hidden"
      style={{
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-text-primary)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto space-y-10 relative z-10">
        {/* Compact Header + Currency Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="space-y-3 max-w-2xl">
            <div
              className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-accent-text)' }}
            >
              <Terminal className="w-4 h-4" />
              <span>TRANSPARENT PRICING // STARTING RATES</span>
            </div>
            <h2
              className="font-display font-extrabold text-[clamp(2.1rem,5.8vw,4rem)] tracking-tight uppercase leading-[0.94]"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              CLEAR “FROM” PRICING.{' '}
              <span
                className="font-serif-italic font-normal text-[1.12em] px-1"
                style={{ color: 'var(--theme-accent-text)' }}
              >
                no surprises.
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
              Essential websites launch in <strong>5–7 days</strong> from <strong>{market === 'UK' ? '£400' : '$500'}</strong>. Select any tier to pre-fill your quote or book a quick call.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
            <div className="flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--theme-text-muted)' }}>
              <Globe2 className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent-text)' }} />
              <span>Currency ({currencyCode}):</span>
            </div>
            <div
              className="inline-flex p-1 rounded-full border"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
              }}
            >
              {(['US', 'UK'] as Market[]).map((m) => {
                const isActive = market === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      sound.playClick(700);
                      setMarket(m);
                    }}
                    className={`btn-tactile px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                      isActive ? 'bg-[#E01A40] text-white font-bold shadow-[0_0_14px_rgba(224,26,64,0.35)]' : ''
                    }`}
                    style={{
                      color: isActive ? '#FFFFFF' : 'var(--theme-text-secondary)',
                    }}
                    aria-pressed={isActive}
                  >
                    <span>{MARKETS[m].flag}</span>
                    <span>{m === 'US' ? 'USD ($)' : 'GBP (£)'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs + Quick Self-Selection Guide */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {[
              { id: 'all', label: 'All Tiers' },
              { id: 'websites', label: 'Websites & Commerce' },
              { id: 'automation', label: 'AI Voice & Automations' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    sound.playClick(600);
                    setActiveTab(tab.id as typeof activeTab);
                  }}
                  className={`btn-tactile min-h-[42px] px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all border ${
                    isActive ? 'bg-[#E01A40] text-white border-[#E01A40] font-bold' : ''
                  }`}
                  style={{
                    backgroundColor: isActive ? '#E01A40' : 'var(--theme-surface)',
                    color: isActive ? '#FFFFFF' : 'var(--theme-text-secondary)',
                    borderColor: isActive ? '#E01A40' : 'var(--theme-border)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            className="flex flex-wrap items-center gap-2 text-[11px] font-mono"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            <span className="uppercase tracking-wider">Quick guide:</span>
            <button
              type="button"
              onClick={() =>
                handleSelectPackage(
                  'essential',
                  'Essential Website',
                  `${currencySymbol}${market === 'UK' ? '400' : '500'}`
                )
              }
              className="px-2.5 py-1.5 rounded-full border hover:border-[#E01A40] transition-colors"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text-secondary)',
              }}
            >
              5–7 day site → <strong style={{ color: 'var(--theme-text-primary)' }}>{currencySymbol}{market === 'UK' ? '400' : '500'}</strong>
            </button>
            <button
              type="button"
              onClick={() =>
                handleSelectPackage(
                  'signature',
                  'Signature Website',
                  `${currencySymbol}${market === 'UK' ? '720' : '900'}`
                )
              }
              className="px-2.5 py-1.5 rounded-full border hover:border-[#E01A40] transition-colors"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text-secondary)',
              }}
            >
              Flagship conversion → <strong style={{ color: 'var(--theme-text-primary)' }}>{currencySymbol}{market === 'UK' ? '720' : '900'}</strong>
            </button>
            <button
              type="button"
              onClick={() =>
                handleSelectPackage(
                  'ai_voice',
                  '24/7 AI Voice Receptionist',
                  `${currencySymbol}${market === 'UK' ? '680' : '850'}`
                )
              }
              className="px-2.5 py-1.5 rounded-full border hover:border-[#E01A40] transition-colors"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text-secondary)',
              }}
            >
              24/7 phone AI → <strong style={{ color: 'var(--theme-text-primary)' }}>{currencySymbol}{market === 'UK' ? '680' : '850'}</strong>
            </button>
          </div>
        </div>

        {/* 01. WEBSITE & COMMERCE PACKAGES */}
        {(activeTab === 'all' || activeTab === 'websites') && (
          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight" style={{ color: 'var(--theme-text-primary)' }}>
                Websites &amp; Online Stores
              </h3>
              <span className="font-mono text-xs uppercase" style={{ color: 'var(--theme-text-muted)' }}>
                {currencyCode} • 50% Upfront
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {websitePackages.map((pkg) => {
                const rawPrice = pkg.price[market];
                const displayPrice = rawPrice ? `${currencySymbol}${rawPrice.toLocaleString()}` : 'Custom quote';
                const isRecommended = Boolean(pkg.recommended);
                const isSelected = selectedServiceId === pkg.id;

                return (
                  <div
                    key={pkg.id}
                    onClick={() => handleSelectPackage(pkg.id, pkg.name, displayPrice)}
                    className={`relative flex flex-col justify-between p-6 rounded-2xl space-y-5 cursor-pointer group pricing-card-interactive ${
                      isSelected
                        ? 'is-selected border-2 border-[#E01A40] shadow-[0_0_24px_rgba(224,26,64,0.2)]'
                        : isRecommended
                        ? 'border-2 border-[#E01A40]/70'
                        : 'border'
                    }`}
                    style={{
                      backgroundColor: isSelected
                        ? (isDark ? '#191315' : '#FFF5F6')
                        : 'var(--theme-surface-card)',
                      borderColor: isSelected || isRecommended ? '#E01A40' : 'var(--theme-border-card)',
                    }}
                  >
                    {(isSelected || isRecommended) && (
                      <div className="absolute -top-3 left-5 px-3 py-0.5 rounded-full bg-[#E01A40] text-white font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-1">
                        {isSelected ? <CheckCircle2 className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                        <span>{isSelected ? 'Selected' : 'Popular'}</span>
                      </div>
                    )}

                    <div className="space-y-4">
                      <div>
                        <span className="font-mono text-xs uppercase tracking-wider block" style={{ color: 'var(--theme-text-muted)' }}>
                          {pkg.pages}
                        </span>
                        <h4 className="font-display font-extrabold text-xl uppercase tracking-tight mt-0.5" style={{ color: 'var(--theme-text-primary)' }}>
                          {pkg.name}
                        </h4>
                        <p className="text-sm leading-snug mt-1.5" style={{ color: 'var(--theme-text-secondary)' }}>
                          {pkg.tagline}
                        </p>
                      </div>

                      <div className="pt-3 border-t" style={{ borderColor: 'var(--theme-border)' }}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs uppercase" style={{ color: 'var(--theme-text-muted)' }}>
                            From
                          </span>
                          {pkg.isPlaceholderPrice && (
                            <span
                              className="font-mono text-[10px] uppercase px-2 py-0.5 rounded border"
                              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}
                            >
                              Placeholder Est.
                            </span>
                          )}
                        </div>
                        <div className="flex items-baseline gap-1.5 mt-0.5">
                          <span className="font-display font-black text-3xl" style={{ color: 'var(--theme-text-primary)' }}>
                            {displayPrice}
                          </span>
                          <span className="font-mono text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                            • {pkg.turnaround}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2 pt-3 border-t text-xs sm:text-sm" style={{ borderColor: 'var(--theme-border)' }}>
                        {pkg.features.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--theme-accent-text)' }} />
                            <span className="leading-snug" style={{ color: 'var(--theme-text-secondary)' }}>
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPackage(pkg.id, pkg.name, displayPrice);
                      }}
                      className={`btn-tactile w-full min-h-[44px] py-2.5 px-4 rounded-full font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-1.5 transition-all ${
                        isSelected || isRecommended
                          ? 'bg-[#E01A40] hover:bg-[#FF2A44] text-white'
                          : 'border hover:bg-[#E01A40] hover:text-white hover:border-[#E01A40]'
                      }`}
                      style={{
                        backgroundColor: isSelected || isRecommended ? '#E01A40' : 'var(--theme-surface-elevated)',
                        color: isSelected || isRecommended ? '#FFFFFF' : 'var(--theme-text-primary)',
                        borderColor: isSelected || isRecommended ? '#E01A40' : 'var(--theme-border)',
                      }}
                    >
                      <span>{isSelected ? 'Selected — Inquire' : pkg.ctaText}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 02. AI VOICE AGENTS & AUTOMATION PACKAGES */}
        {(activeTab === 'all' || activeTab === 'automation') && (
          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight" style={{ color: 'var(--theme-text-primary)' }}>
                AI Voice Agents, Chatbots &amp; Automations
              </h3>
              <span className="font-mono text-xs uppercase" style={{ color: 'var(--theme-text-muted)' }}>
                One-Time Setup ({currencyCode})
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {aiServices.map((service) => {
                const rawPrice = service.price[market];
                const displayPrice = rawPrice ? `${currencySymbol}${rawPrice.toLocaleString()}` : 'Custom Quote';
                const isSelected = selectedServiceId === service.id;

                const iconMap: Record<string, React.ReactNode> = {
                  ai_chatbot: <Bot className="w-4 h-4" style={{ color: 'var(--theme-accent-text)' }} />,
                  workflow_automation: <Zap className="w-4 h-4" style={{ color: 'var(--theme-accent-text)' }} />,
                  ai_voice: <PhoneCall className="w-4 h-4" style={{ color: 'var(--theme-accent-text)' }} />,
                  custom_ai: <Sparkles className="w-4 h-4" style={{ color: 'var(--theme-accent-text)' }} />,
                };

                return (
                  <div
                    key={service.id}
                    onClick={() => handleSelectPackage(service.id, service.name, displayPrice)}
                    className={`relative p-6 rounded-2xl border flex flex-col justify-between space-y-4 cursor-pointer pricing-card-interactive ${
                      isSelected ? 'is-selected border-2 border-[#E01A40]' : ''
                    }`}
                    style={{
                      backgroundColor: isSelected
                        ? (isDark ? '#191315' : '#FFF5F6')
                        : 'var(--theme-surface-card)',
                      borderColor: isSelected ? '#E01A40' : 'var(--theme-border-card)',
                    }}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-9 h-9 rounded-xl bg-[#E01A40]/15 border border-[#E01A40]/30 flex items-center justify-center">
                          {iconMap[service.id]}
                        </div>
                        {service.isPlaceholderPrice && (
                          <span
                            className="font-mono text-[10px] uppercase px-2 py-0.5 rounded border"
                            style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}
                          >
                            Placeholder Est.
                          </span>
                        )}
                      </div>

                      <div>
                        <h4 className="font-display font-bold text-lg uppercase leading-tight" style={{ color: 'var(--theme-text-primary)' }}>
                          {service.name}
                        </h4>
                        <div className="flex items-baseline gap-1.5 mt-1.5">
                          <span className="font-mono text-xs uppercase" style={{ color: 'var(--theme-text-muted)' }}>
                            {rawPrice ? 'From' : ''}
                          </span>
                          <span className="font-display font-black text-2xl" style={{ color: 'var(--theme-text-primary)' }}>
                            {displayPrice}
                          </span>
                          <span className="font-mono text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                            {rawPrice ? `setup • ${service.turnaround}` : `• ${service.turnaround}`}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm leading-snug" style={{ color: 'var(--theme-text-secondary)' }}>
                        {service.tagline}
                      </p>

                      <div className="space-y-1.5 pt-2 border-t text-xs" style={{ borderColor: 'var(--theme-border)' }}>
                        {service.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--theme-accent-text)' }} />
                            <span style={{ color: 'var(--theme-text-secondary)' }}>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPackage(service.id, service.name, displayPrice);
                      }}
                      className={`btn-tactile w-full min-h-[44px] py-2.5 px-4 rounded-full border font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-1.5 transition-all ${
                        isSelected ? 'bg-[#E01A40] text-white border-[#E01A40]' : 'hover:bg-[#E01A40] hover:text-white hover:border-[#E01A40]'
                      }`}
                      style={{
                        backgroundColor: isSelected ? '#E01A40' : 'var(--theme-surface-elevated)',
                        color: isSelected ? '#FFFFFF' : 'var(--theme-text-primary)',
                        borderColor: isSelected ? '#E01A40' : 'var(--theme-border)',
                      }}
                    >
                      <span>{isSelected ? 'Selected' : service.ctaText}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 03. COMPACT OPTIONAL CARE PLAN + POLICY BAR */}
        <div
          className="p-5 sm:p-6 rounded-2xl border space-y-4"
          style={{
            backgroundColor: 'var(--theme-surface-card)',
            borderColor: 'var(--theme-border-card)',
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <ShieldCheck className="w-4 h-4" style={{ color: 'var(--theme-accent-text)' }} />
                <span className="font-mono text-xs uppercase font-bold" style={{ color: 'var(--theme-accent-text)' }}>
                  OPTIONAL MONTHLY CARE PLAN
                </span>
                <span
                  className="font-mono text-[10px] uppercase px-2 py-0.5 rounded border"
                  style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}
                >
                  Placeholder Est. • Defaults Unselected
                </span>
              </div>
              <p className="text-sm" style={{ color: 'var(--theme-text-secondary)' }}>
                From <strong style={{ color: 'var(--theme-text-primary)' }}>{currencySymbol}{maintenancePlan.price[market]}/mo</strong> — uptime checks, updates, backups &amp; 1 hr/mo minor edits. Cancel anytime.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowCareDetails((v) => !v)}
              className="btn-tactile inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full border font-mono text-xs uppercase tracking-wider shrink-0 self-start md:self-auto"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text-primary)',
              }}
              aria-expanded={showCareDetails}
            >
              <span>{showCareDetails ? 'Hide Details' : 'Included / Excluded'}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showCareDetails ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {showCareDetails && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t text-xs sm:text-sm" style={{ borderColor: 'var(--theme-border)' }}>
              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase block" style={{ color: 'var(--theme-text-primary)' }}>
                  Included:
                </span>
                {maintenancePlan.inclusions.map((inc) => (
                  <div key={inc} className="flex items-start gap-2" style={{ color: 'var(--theme-text-secondary)' }}>
                    <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--theme-accent-text)' }} />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase block" style={{ color: 'var(--theme-text-muted)' }}>
                  Direct Client Billing (Excluded):
                </span>
                {maintenancePlan.exclusions.map((exc) => (
                  <div key={exc} className="flex items-start gap-2" style={{ color: 'var(--theme-text-muted)' }}>
                    <span style={{ color: 'var(--theme-accent-text)' }}>✕</span>
                    <span>{exc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-4 border-t" style={{ borderColor: 'var(--theme-border)' }}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono flex-1" style={{ color: 'var(--theme-text-muted)' }}>
              <div>✓ 50% upfront / 50% on launch</div>
              <div>✓ 100% code &amp; design ownership</div>
              <div>✓ Direct client API &amp; hosting billing</div>
              <div>✓ Weekly staging preview links</div>
            </div>

            <button
              type="button"
              onClick={() => {
                sound.playChime();
                triggerBookingCall(() => onOpenContact());
              }}
              className="btn-tactile inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs uppercase tracking-wider font-bold shrink-0"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book a free 15-min call</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
