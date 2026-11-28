import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Terminal,
  Send,
  CheckCircle2,
  Mail,
  Copy,
  Check,
  Loader2,
  User,
  MessageSquare,
  MessageCircle,
  Calendar,
  ArrowUpRight,
  Layers
} from 'lucide-react';
import { sound } from '../utils/audio';
import { trackMetaLead } from '../utils/metaPixel';
import { submitLead, getSubmitCooldownSeconds } from '../utils/contactApi';
import { UtmAttribution, captureUtmParams } from '../utils/utm';
import { takePendingInquiryPreset } from '../utils/inquiryPreset';
import {
  useMarket,
  Market,
  MARKETS,
  getCanonicalPriceRecord,
  getBudgetOptions,
  getDefaultBudget,
  getVisibleMarkets,
  formatMoney,
  OPTIONAL_MAINTENANCE,
} from '../utils/geoPricing';
import { useTheme } from '../utils/theme';
import {
  STUDIO_CONFIG,
  getBookingCallUrl,
  getMailtoUrl,
  getWhatsAppUrl,
} from '../config/studio';

export const ContactSection: React.FC = () => {
  const { market, setMarket, currencySymbol, currencyCode, websitePackages, aiServices } = useMarket();
  const { isDark } = useTheme();
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [selectedServiceId, setSelectedServiceId] = useState<string>('signature');
  const [includeMaintenance, setIncludeMaintenance] = useState<boolean>(false);
  const [selectedBudget, setSelectedBudget] = useState<string>('$900 – $1,800');
  const [customBudgetValue, setCustomBudgetValue] = useState<string>('');
  const [preferredContact, setPreferredContact] = useState<'email' | 'call' | 'whatsapp'>('email');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    leadId?: string;
    mailtoFallback?: string;
    warning?: string;
  } | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [utm, setUtm] = useState<UtmAttribution>({});

  useEffect(() => {
    setUtm(captureUtmParams());
  }, []);

  const whatsappUrl = getWhatsAppUrl();
  const bookingUrl = getBookingCallUrl();

  const allServices = useMemo(() => [
    ...websitePackages.map((p) => ({
      id: p.id,
      name: p.name,
      category: 'Website' as const,
      price: p.price[market],
    })),
    ...aiServices.map((a) => ({
      id: a.id,
      name: a.name,
      category: 'AI & Automation' as const,
      price: a.price[market],
    })),
  ], [websitePackages, aiServices, market]);

  const getDefaultBudgetForService = (serviceId: string, currentMarket: Market): string =>
    getDefaultBudget(currentMarket, serviceId);

  const budgetOptions = useMemo(() => getBudgetOptions(market, selectedServiceId), [market, selectedServiceId]);

  const handleSelectService = (serviceId: string, customBudget?: string) => {
    setSelectedServiceId(serviceId);
    setSelectedBudget(customBudget || getDefaultBudgetForService(serviceId, market));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inquiryServiceChanged', {
          detail: { serviceId },
        })
      );
    }
  };

  useEffect(() => {
    if (selectedBudget !== 'Custom Budget') {
      setSelectedBudget(getDefaultBudgetForService(selectedServiceId, market));
    }
  }, [market, selectedServiceId]);

  useEffect(() => {
    const handlePreset = (e: Event) => {
      const customEvent = e as CustomEvent<{
        serviceId?: string;
        service?: string;
        budget?: string;
        market?: Market;
        brief?: string;
        maintenance?: boolean;
        preferredContact?: 'email' | 'call' | 'whatsapp';
        focusForm?: boolean;
      }>;
      const detail = customEvent.detail;
      takePendingInquiryPreset(); // handled live — don't replay on next mount
      if (!detail) return;

      const validMarket = detail.market && detail.market in MARKETS ? detail.market : null;
      const targetMarket = validMarket ?? market;
      if (validMarket) {
        setMarket(validMarket);
      }
      let targetServiceId = selectedServiceId;
      if (detail.serviceId) {
        targetServiceId = detail.serviceId;
        setSelectedServiceId(detail.serviceId);
      } else if (detail.service) {
        const found = allServices.find((s) =>
          s.name.toLowerCase().includes(detail.service!.toLowerCase())
        );
        if (found) {
          targetServiceId = found.id;
          setSelectedServiceId(found.id);
        }
      }
      if (detail.budget) {
        setSelectedBudget(detail.budget);
      } else {
        setSelectedBudget(getDefaultBudgetForService(targetServiceId, targetMarket));
      }
      if (detail.brief) {
        setMessage((prev) => (prev ? `${prev}\n\n${detail.brief}` : detail.brief!));
      }
      if (typeof detail.maintenance === 'boolean') {
        setIncludeMaintenance(detail.maintenance);
      }
      if (detail.preferredContact) {
        setPreferredContact(detail.preferredContact);
      }
      if (detail.focusForm) {
        setTimeout(() => {
          nameInputRef.current?.focus({ preventScroll: true });
        }, 350);
      }
    };

    window.addEventListener('setInquiryPreset', handlePreset);
    const pendingPreset = takePendingInquiryPreset();
    if (pendingPreset) handlePreset(new CustomEvent('setInquiryPreset', { detail: pendingPreset }));
    return () => window.removeEventListener('setInquiryPreset', handlePreset);
  }, [allServices, market, selectedServiceId, setMarket]);

  const activeService = allServices.find((s) => s.id === selectedServiceId) || allServices[1] || allServices[0];
  const canonicalPrice = getCanonicalPriceRecord(selectedServiceId, market, includeMaintenance);

  const handleCopyEmail = () => {
    sound.playClick(800);
    navigator.clipboard.writeText(STUDIO_CONFIG.contactEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const finalBudgetText =
    selectedBudget === 'Custom Budget'
      ? `${currencySymbol}${customBudgetValue.trim() || 'Custom'} (Custom Estimate)`
      : selectedBudget;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    sound.playClick(900);

    const errors: { [key: string]: string } = {};
    if (!name.trim()) errors.name = 'Please enter your name';
    if (!email.trim() || !email.includes('@')) errors.email = 'Please enter a valid email address';
    if (selectedBudget === 'Custom Budget' && !customBudgetValue.trim()) {
      errors.budget = 'Please enter your estimated budget';
    }
    const cooldown = getSubmitCooldownSeconds();
    if (cooldown > 0) errors.form = `You just sent an inquiry. Please wait ${cooldown}s before sending another.`;

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setFormErrors({});

    if (!honeypot) {
      trackMetaLead({
        value: finalBudgetText,
        currency: currencyCode,
        services: [activeService?.name || selectedServiceId],
      });
    }

    const result = await submitLead({
      name: name.trim(),
      email: email.trim(),
      market,
      serviceId: selectedServiceId,
      budget: finalBudgetText,
      message: message.trim() || undefined,
      preferredContact,
      includeMaintenance,
      honeypot,
    });

    setIsSubmitting(false);
    setIsSubmitted(true);
    sound.playChime();

    if (result.success) {
      setSubmissionResult({
        leadId: result.leadId,
      });
    } else {
      setSubmissionResult({
        leadId: result.leadId,
        mailtoFallback: result.mailtoFallback,
        warning: `Direct form endpoint did not respond cleanly. You can also send your pre-filled inquiry straight to ${STUDIO_CONFIG.contactEmail} below.`,
      });
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setSubmissionResult(null);
    setName('');
    setEmail('');
    setMessage('');
    setCustomBudgetValue('');
    setIncludeMaintenance(false);
    setFormErrors({});
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-200 overflow-hidden"
      style={{
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-text-primary)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold" style={{ color: 'var(--theme-accent-text)' }}>
              <Terminal className="w-4 h-4" />
              <span>START YOUR PROJECT // FAST CONTACT</span>
            </div>
            <h1 className="font-display font-extrabold text-[clamp(2.2rem,6vw,4.25rem)] tracking-tight uppercase leading-[0.94]" style={{ color: 'var(--theme-text-primary)' }}>
              BOOK A CALL OR <br />
              <span
                className="font-serif-italic font-normal text-[1.1em]"
                style={{ color: 'var(--theme-accent-text)' }}
              >
                send your brief.
              </span>
            </h1>
            <p className="font-space text-base sm:text-lg leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
              Pick a project type and budget below, or reach out directly on WhatsApp or email for a quick scope reply within 24 hours.
            </p>
          </div>

          {/* Direct Email & Market Switcher */}
          <div className="flex flex-col sm:items-end gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-tactile inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-mono transition-all min-h-[44px]"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text-secondary)',
              }}
            >
              <Mail className="w-3.5 h-3.5 text-[#F3264B]" />
              <span>{STUDIO_CONFIG.contactEmail}</span>
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3 h-3" style={{ color: 'var(--theme-text-muted)' }} />}
            </button>
            <span className="text-xs font-mono" style={{ color: 'var(--theme-text-muted)' }}>
              Replies within 24h • 50% upfront milestone policy
            </span>
          </div>
        </div>

        {/* Main 2-Column Layout: Fast Direct Channels + Single-View Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Call / WhatsApp / Email */}
          <div className="lg:col-span-4 space-y-4">
            {/* 15-min Call Card */}
            <div
              className="interactive-card p-6 rounded-2xl border space-y-4 transition-all hover:border-[#E01A40]/70 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(224,26,64,0.16)]"
              style={{
                backgroundColor: 'var(--theme-surface-card)',
                borderColor: 'var(--theme-border-card)',
              }}
            >
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold" style={{ color: 'var(--theme-accent-text)' }}>
                <Calendar className="w-4 h-4" />
                <span>FASTEST OPTION</span>
              </div>
              <h3 className="font-display font-bold text-xl uppercase" style={{ color: 'var(--theme-text-primary)' }}>
                Book a free 15-min call
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                Walk through your business goals, timeline, and fixed-price estimate live.
              </p>
              {bookingUrl ? (
                <>
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playChime()}
                    className="btn-tactile w-full min-h-[46px] px-5 py-3 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(224,26,64,0.35)]"
                  >
                    <span>Book a free 15-min call</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <p className="text-[11px] font-mono text-center" style={{ color: 'var(--theme-text-muted)' }}>
                    Cal Video · Mon–Fri, 9 AM – 6 PM US Eastern
                  </p>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    sound.playChime();
                    setPreferredContact('call');
                    nameInputRef.current?.focus();
                  }}
                  className="btn-tactile w-full min-h-[46px] px-5 py-3 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(224,26,64,0.35)]"
                >
                  <span>Book a free 15-min call</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* WhatsApp Direct Link Card */}
            <div
              className="interactive-card p-6 rounded-2xl border space-y-3 transition-all hover:border-[#E01A40]/70 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(224,26,64,0.16)]"
              style={{
                backgroundColor: 'var(--theme-surface-card)',
                borderColor: 'var(--theme-border-card)',
              }}
            >
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold" style={{ color: 'var(--theme-accent-text)' }}>
                <MessageCircle className="w-4 h-4" />
                <span>DIRECT WHATSAPP</span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                Prefer quick voice notes or texting from your phone? Message directly on WhatsApp.
              </p>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick(700)}
                  className="btn-tactile w-full min-h-[44px] px-4 py-2.5 rounded-full border font-mono text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 hover:border-[#E01A40]"
                  style={{
                    backgroundColor: 'var(--theme-surface-elevated)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-primary)',
                  }}
                >
                  <MessageCircle className="w-4 h-4 text-[#E01A40]" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <a
                  href={`https://wa.me/`}
                  onClick={(e) => {
                    e.preventDefault();
                    sound.playClick(700);
                    setPreferredContact('whatsapp');
                    nameInputRef.current?.focus();
                  }}
                  className="btn-tactile w-full min-h-[44px] px-4 py-2.5 rounded-full border font-mono text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 hover:border-[#E01A40]"
                  style={{
                    backgroundColor: 'var(--theme-surface-elevated)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-primary)',
                  }}
                >
                  <MessageCircle className="w-4 h-4 text-[#E01A40]" />
                  <span>Reply to me on WhatsApp</span>
                </a>
              )}
              <a
                href={getMailtoUrl('Project Inquiry — Valliance Studio')}
                className="inline-flex min-h-[24px] items-center gap-1.5 text-xs font-mono hover:text-[#E01A40] transition-colors pt-1"
                style={{ color: 'var(--theme-text-muted)' }}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Or email {STUDIO_CONFIG.contactEmail}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Streamlined Form Container */}
          <div
            className="lg:col-span-8 p-6 sm:p-8 rounded-3xl border shadow-2xl relative transition-colors duration-200"
            style={{
              backgroundColor: 'var(--theme-surface-card)',
              borderColor: 'var(--theme-border)',
            }}
          >
            {isSubmitted && submissionResult ? (
              <div className="py-8 text-center space-y-6 max-w-lg mx-auto">
                <div className="w-14 h-14 rounded-full bg-[#F3264B]/10 border border-[#F3264B]/40 flex items-center justify-center mx-auto text-[#F3264B]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <span className="font-mono text-xs text-[#F3264B] uppercase tracking-widest font-semibold block">
                    INQUIRY SENT TO {STUDIO_CONFIG.contactEmail} // {submissionResult.leadId}
                  </span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight" style={{ color: 'var(--theme-text-primary)' }}>
                    Got it, {name}.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                    Your inquiry for <strong style={{ color: 'var(--theme-text-primary)' }}>{canonicalPrice.serviceName}</strong> ({finalBudgetText}) has been sent. Expect a reply within 24 hours.
                  </p>
                </div>

                {submissionResult.warning && (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 text-left space-y-2">
                    <p>{submissionResult.warning}</p>
                    {submissionResult.mailtoFallback && (
                      <a
                        href={submissionResult.mailtoFallback}
                        className="inline-flex items-center gap-1.5 text-white underline font-mono text-xs"
                      >
                        <span>Open pre-filled email to {STUDIO_CONFIG.contactEmail} ↗</span>
                      </a>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={resetForm}
                  className="btn-tactile px-6 py-3 rounded-full border font-mono text-xs uppercase tracking-wider min-h-[44px]"
                  style={{
                    backgroundColor: 'var(--theme-surface)',
                    color: 'var(--theme-text-primary)',
                    borderColor: 'var(--theme-border)',
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input type="hidden" name="utm_source" value={utm.utm_source || ''} />
                <input type="hidden" name="utm_medium" value={utm.utm_medium || ''} />
                <input type="hidden" name="utm_campaign" value={utm.utm_campaign || ''} />
                <input type="hidden" name="utm_content" value={utm.utm_content || ''} />
                <input type="hidden" name="utm_term" value={utm.utm_term || ''} />
                {/* honeypot: hidden from people and screen readers, bots fill it */}
                <input
                  type="text"
                  name="_honey"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] w-px h-px opacity-0 pointer-events-none"
                />
                {/* Top Header + Currency Sync */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--theme-border)' }}>
                  <div>
                    <h3 className="font-display font-bold text-xl uppercase" style={{ color: 'var(--theme-text-primary)' }}>
                      Quick Project Inquiry
                    </h3>
                    <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--theme-text-muted)' }}>
                      Sending to {STUDIO_CONFIG.contactEmail} · Scope selected:{' '}
                      <strong style={{ color: 'var(--theme-accent-text)' }}>
                        {activeService?.name} ({finalBudgetText})
                        {includeMaintenance ? ` + ${formatMoney(market, OPTIONAL_MAINTENANCE.price[market])}/mo Care` : ''}
                      </strong>
                    </p>
                  </div>

                  <div
                    className="inline-flex p-1 rounded-full border shrink-0 self-start sm:self-auto"
                    style={{
                      backgroundColor: 'var(--theme-surface-elevated)',
                      borderColor: 'var(--theme-border)',
                    }}
                  >
                    {getVisibleMarkets(market).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          sound.playClick(600);
                          setMarket(m);
                        }}
                        className={`btn-tactile px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                          market === m
                            ? 'bg-[#E01A40] text-white font-bold shadow-[0_0_12px_rgba(224,26,64,0.4)]'
                            : 'hover:opacity-80'
                        }`}
                        style={{
                          color: market === m ? '#FFFFFF' : 'var(--theme-text-secondary)',
                        }}
                      >
                        <span>{MARKETS[m].flag}</span>
                        <span>{MARKETS[m].currencyCode}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="contact-full-name" className="text-xs font-mono uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--theme-text-primary)' }}>
                      <User className="w-3.5 h-3.5 text-[#E01A40]" />
                      <span>Name *</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-full-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full p-3.5 rounded-xl border text-base focus:border-[#E01A40] focus:outline-none"
                      style={{
                        backgroundColor: 'var(--theme-surface-elevated)',
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-text-primary)',
                      }}
                    />
                    {formErrors.name && (
                      <p className="text-xs text-[#E01A40] font-mono">{formErrors.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-work-email" className="text-xs font-mono uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--theme-text-primary)' }}>
                      <Mail className="w-3.5 h-3.5 text-[#E01A40]" />
                      <span>Email *</span>
                    </label>
                    <input
                      id="contact-work-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full p-3.5 rounded-xl border text-base focus:border-[#E01A40] focus:outline-none"
                      style={{
                        backgroundColor: 'var(--theme-surface-elevated)',
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-text-primary)',
                      }}
                    />
                    {formErrors.email && (
                      <p className="text-xs text-[#E01A40] font-mono">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Project Type */}
                <div className="space-y-2">
                  <label htmlFor="contact-project-type" className="text-xs font-mono uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--theme-text-primary)' }}>
                    <Layers className="w-3.5 h-3.5 text-[#E01A40]" />
                    <span>Project Type *</span>
                  </label>
                  <select
                    id="contact-project-type"
                    value={selectedServiceId}
                    onChange={(e) => {
                      sound.playClick(600);
                      handleSelectService(e.target.value);
                    }}
                    className="select-tool-dropdown w-full p-3.5 rounded-xl border text-base focus:outline-none cursor-pointer"
                    style={{
                      backgroundColor: 'var(--theme-surface-elevated)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text-primary)',
                    }}
                  >
                    {allServices.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.price ? `From ${currencySymbol}${s.price.toLocaleString()}` : 'Custom quote'})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget */}
                <div className="space-y-2.5">
                  <span className="text-xs font-mono uppercase tracking-wider block" style={{ color: 'var(--theme-text-primary)' }}>
                    Estimated Budget ({currencyCode} {currencySymbol}) *
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {budgetOptions.map((b) => {
                      const isSelected = selectedBudget === b;
                      return (
                        <button
                          key={b}
                          type="button"
                          onClick={() => {
                            sound.playClick(600);
                            setSelectedBudget(b);
                          }}
                          className={`btn-tactile min-h-[44px] px-3.5 py-2.5 rounded-xl border text-center font-mono text-xs whitespace-nowrap transition-all ${
                            isSelected
                              ? 'bg-[#E01A40] text-white border-[#E01A40] font-bold shadow-[0_0_14px_rgba(224,26,64,0.35)]'
                              : 'hover:border-[#E01A40]/50'
                          }`}
                          style={{
                            backgroundColor: isSelected ? '#E01A40' : 'var(--theme-surface-elevated)',
                            color: isSelected ? '#FFFFFF' : 'var(--theme-text-secondary)',
                            borderColor: isSelected ? '#E01A40' : 'var(--theme-border)',
                          }}
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>

                  {selectedBudget === 'Custom Budget' && (
                    <div className="pt-1">
                      <input
                        id="custom-budget-input"
                        type="text"
                        aria-label={`Custom Budget Amount in ${currencyCode}`}
                        value={customBudgetValue}
                        onChange={(e) => setCustomBudgetValue(e.target.value)}
                        placeholder={`Enter target budget (${currencyCode})`}
                        className="w-full sm:max-w-sm p-3 rounded-xl border text-base focus:border-[#E01A40] focus:outline-none"
                        style={{
                          backgroundColor: 'var(--theme-surface-elevated)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text-primary)',
                        }}
                      />
                      {formErrors.budget && (
                        <p className="text-xs text-[#E01A40] mt-1 font-mono">{formErrors.budget}</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Preferred Reply Mode + Optional Notes */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider block" style={{ color: 'var(--theme-text-muted)' }}>
                      Preferred Reply Method
                    </span>
                    <div className="grid grid-cols-3 gap-2 max-w-md">
                      {[
                        { id: 'email', label: 'Email' },
                        { id: 'call', label: '15-Min Call' },
                        { id: 'whatsapp', label: 'WhatsApp' },
                      ].map((mode) => {
                        const isActive = preferredContact === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => {
                              sound.playClick(600);
                              setPreferredContact(mode.id as typeof preferredContact);
                            }}
                            className={`btn-tactile min-h-[40px] px-3 py-2 rounded-xl border text-center font-mono text-xs transition-all ${
                              isActive ? 'border-[#E01A40] font-bold' : ''
                            }`}
                            style={{
                              backgroundColor: isActive
                                ? (isDark ? '#191516' : '#FFF5F6')
                                : 'var(--theme-surface-elevated)',
                              borderColor: isActive ? '#E01A40' : 'var(--theme-border)',
                              color: isActive ? 'var(--theme-accent-text)' : 'var(--theme-text-secondary)',
                            }}
                          >
                            {mode.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-project-brief" className="text-xs font-mono uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--theme-text-primary)' }}>
                      <MessageSquare className="w-3.5 h-3.5 text-[#E01A40]" />
                      <span>Project Notes (Optional)</span>
                    </label>
                    <textarea
                      id="contact-project-brief"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your business, current site link, or timeline..."
                      className="w-full p-3.5 rounded-xl border text-base focus:border-[#E01A40] focus:outline-none resize-none"
                      style={{
                        backgroundColor: 'var(--theme-surface-elevated)',
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-text-primary)',
                      }}
                    />
                  </div>
                </div>

                {/* Optional Maintenance Checkbox */}
                <label
                  htmlFor="contact-care-plan"
                  className="flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer select-none text-xs sm:text-sm"
                  style={{
                    backgroundColor: 'var(--theme-surface-elevated)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-secondary)',
                  }}
                >
                  <input
                    id="contact-care-plan"
                    type="checkbox"
                    checked={includeMaintenance}
                    onChange={(e) => setIncludeMaintenance(e.target.checked)}
                    className="w-4 h-4 accent-[#E01A40] rounded cursor-pointer shrink-0"
                  />
                  <span>
                    Add Optional Monthly Care Plan ({formatMoney(market, OPTIONAL_MAINTENANCE.price[market])}/mo — optional, unchecked by default)
                  </span>
                </label>

                {formErrors.form && (
                  <p role="alert" className="text-xs text-[#E01A40] font-mono">{formErrors.form}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-tactile w-full min-h-[50px] px-8 py-3.5 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-bold shadow-[0_0_28px_rgba(224,26,64,0.4)] flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Project Inquiry</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 text-[11px] font-mono text-center"
                  style={{ color: 'var(--theme-text-muted)' }}
                >
                  <div>1. Personal reply within 24h</div>
                  <div>2. Free 15-min fixed-price scope</div>
                  <div>3. 50% upfront to start sprint</div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
