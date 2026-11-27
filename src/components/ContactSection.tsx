import React, { useState, useEffect, useMemo } from 'react';
import {
  Terminal,
  Send,
  CheckCircle2,
  Mail,
  Copy,
  Check,
  Loader2,
  ChevronRight,
  ChevronLeft,
  Building,
  User,
  Globe,
  MessageSquare,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { sound } from '../utils/audio';
import { trackMetaLead } from '../utils/metaPixel';
import { submitLead } from '../utils/contactApi';
import { useMarket, Market, MARKETS, getCanonicalPriceRecord, OPTIONAL_MAINTENANCE } from '../utils/geoPricing';
import { useTheme } from '../utils/theme';

export const ContactSection: React.FC = () => {
  const { market, setMarket, currencySymbol, currencyCode, websitePackages, aiServices } = useMarket();
  const { isDark } = useTheme();

  // Wizard Step: 1 = Service, 2 = Budget & Timeline, 3 = Contact & Scope, 4 = Review & Confirm
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form Fields
  const [selectedServiceId, setSelectedServiceId] = useState<string>('signature');
  const [includeMaintenance, setIncludeMaintenance] = useState<boolean>(false); // Defaults to UNSELECTED per requirement
  const [selectedBudget, setSelectedBudget] = useState<string>('$1,500 – $3,000');
  const [customBudgetValue, setCustomBudgetValue] = useState<string>('');
  const [selectedTimeline, setSelectedTimeline] = useState<string>('Standard / Next 30–45 Days');
  const [preferredContact, setPreferredContact] = useState<'email' | 'call' | 'whatsapp'>('email');

  // Step 1 category filter
  const [step1Category, setStep1Category] = useState<'all' | 'Website' | 'AI Automation'>('all');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [message, setMessage] = useState('');
  const [acknowledgedAccountNotice, setAcknowledgedAccountNotice] = useState(true);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    leadId?: string;
    mailtoFallback?: string;
    warning?: string;
  } | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Combine services for selection list (memoized)
  const allServices = useMemo(() => [
    ...websitePackages.map((p) => ({
      id: p.id,
      name: p.name,
      category: 'Website' as const,
      price: p.price[market],
      tagline: p.tagline,
      recommended: p.recommended,
    })),
    ...aiServices.map((a) => ({
      id: a.id,
      name: a.name,
      category: 'AI Automation' as const,
      price: a.price[market],
      tagline: a.tagline,
      recommended: false,
    })),
  ], [websitePackages, aiServices, market]);

  const filteredServices = useMemo(() => {
    if (step1Category === 'all') return allServices;
    return allServices.filter((s) => s.category === step1Category);
  }, [allServices, step1Category]);

  // Dynamic budget options based on active market currency & selected service
  const getBudgetOptionsForService = (serviceId: string, currentMarket: Market): string[] => {
    const isAiLowTier = serviceId === 'ai_chatbot' || serviceId === 'workflow_automation';
    if (currentMarket === 'UK') {
      if (isAiLowTier) {
        return [
          '£300 – £600',
          '£600 – £1,200',
          '£1,200 – £2,500',
          '£2,500+',
          'Custom Budget',
        ];
      }
      return [
        '£600 – £1,200',
        '£1,200 – £2,400',
        '£2,400 – £4,000',
        '£4,000+',
        'Custom Budget',
      ];
    } else {
      if (isAiLowTier) {
        return [
          '$350 – $750',
          '$750 – $1,500',
          '$1,500 – $3,000',
          '$3,000+',
          'Custom Budget',
        ];
      }
      return [
        '$750 – $1,500',
        '$1,500 – $3,000',
        '$3,000 – $5,000',
        '$5,000+',
        'Custom Budget',
      ];
    }
  };

  const getDefaultBudgetForService = (serviceId: string, currentMarket: Market): string => {
    const options = getBudgetOptionsForService(serviceId, currentMarket);
    if (serviceId === 'ai_chatbot' || serviceId === 'workflow_automation') return options[0];
    if (serviceId === 'essential') return options[0];
    if (serviceId === 'signature') return options[1];
    if (serviceId === 'ai_support') return options[1];
    if (serviceId === 'digital_experience') return options[1];
    if (serviceId === 'custom' || serviceId === 'custom_ai') return 'Custom Budget';
    return options[1] || options[0];
  };

  const budgetOptions = useMemo(
    () => getBudgetOptionsForService(selectedServiceId, market),
    [selectedServiceId, market]
  );

  const timelineOptions = [
    'Urgent / Next 2–3 Weeks',
    'Standard / Next 30–45 Days',
    'Flexible / Next 60+ Days',
    'Exploratory Blueprint Stage',
  ];

  // Service selection helper that ensures budget and broadcast stay in sync
  const handleSelectService = (serviceId: string, customBudget?: string) => {
    setSelectedServiceId(serviceId);
    const newBudget = customBudget || getDefaultBudgetForService(serviceId, market);
    setSelectedBudget(newBudget);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inquiryServiceChanged', {
          detail: { serviceId },
        })
      );
    }
  };

  // Adjust default budget when market flips
  useEffect(() => {
    if (selectedBudget !== 'Custom Budget') {
      setSelectedBudget(getDefaultBudgetForService(selectedServiceId, market));
    }
  }, [market]);

  // Synchronize with pricing packages or chatbot presets
  useEffect(() => {
    const handlePreset = (e: Event) => {
      const customEvent = e as CustomEvent<{
        serviceId?: string;
        service?: string;
        budget?: string;
        market?: Market;
        timeline?: string;
        brief?: string;
        maintenance?: boolean;
      }>;
      const detail = customEvent.detail;
      if (!detail) return;

      const targetMarket = (detail.market === 'US' || detail.market === 'UK') ? detail.market : market;
      if (detail.market && (detail.market === 'US' || detail.market === 'UK')) {
        setMarket(detail.market);
      }
      let targetServiceId = selectedServiceId;
      if (detail.serviceId) {
        targetServiceId = detail.serviceId;
        setSelectedServiceId(detail.serviceId);
      } else if (detail.service) {
        const found = allServices.find((s) => s.name.toLowerCase().includes(detail.service!.toLowerCase()));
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
      if (detail.timeline) {
        setSelectedTimeline(detail.timeline);
      }
      if (detail.brief) {
        setMessage((prev) => (prev ? `${prev}\n\n${detail.brief}` : detail.brief!));
      }
      if (typeof detail.maintenance === 'boolean') {
        setIncludeMaintenance(detail.maintenance);
      }

      setCurrentStep(2);
    };

    window.addEventListener('setInquiryPreset', handlePreset);
    return () => window.removeEventListener('setInquiryPreset', handlePreset);
  }, [allServices, market, selectedServiceId, setMarket]);

  const activeService = allServices.find((s) => s.id === selectedServiceId) || allServices[1];
  const canonicalPrice = getCanonicalPriceRecord(selectedServiceId, market, includeMaintenance);

  const handleNextStep = () => {
    sound.playClick(700);
    const errors: { [key: string]: string } = {};

    if (currentStep === 1) {
      if (!selectedServiceId) errors.service = 'Please select a service tier';
    } else if (currentStep === 2) {
      if (selectedBudget === 'Custom Budget' && !customBudgetValue.trim()) {
        errors.budget = 'Please enter your target budget';
      }
    } else if (currentStep === 3) {
      if (!name.trim()) errors.name = 'Please provide your full name';
      if (!email.trim() || !email.includes('@')) errors.email = 'Please provide a valid business email';
      if (!organization.trim()) errors.organization = 'Please provide your company or brand name';
      if (!message.trim() || message.length < 15) {
        errors.message = 'Please provide a brief summary of your project goals (min 15 characters)';
      }
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setCurrentStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrevStep = () => {
    sound.playClick(500);
    setFormErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleCopyEmail = () => {
    sound.playClick(800);
    navigator.clipboard.writeText('hello@valliancestudio.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const finalBudgetText =
    selectedBudget === 'Custom Budget'
      ? `${currencySymbol}${customBudgetValue.trim()} (Custom Estimate)`
      : selectedBudget;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep !== 4) {
      handleNextStep();
      return;
    }
    sound.playClick(900);

    if (!acknowledgedAccountNotice) {
      setFormErrors({ notice: 'Please acknowledge the third-party accounts disclosure' });
      return;
    }

    setIsSubmitting(true);
    setFormErrors({});

    // 1. Trigger Meta Lead Pixel Conversion
    trackMetaLead({
      value: finalBudgetText,
      currency: currencyCode,
      services: [activeService.name],
      organization: organization.trim(),
    });

    // 2. Transmit Lead with canonical server-side validated pricing and maintenance choice
    const result = await submitLead({
      name: name.trim(),
      email: email.trim(),
      organization: organization.trim(),
      websiteUrl: websiteUrl.trim() || undefined,
      market,
      serviceId: selectedServiceId,
      budget: finalBudgetText,
      timeline: selectedTimeline,
      message: message.trim(),
      preferredContact,
      includeMaintenance,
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
        warning: 'Transmission filtered by strict corporate mail relay. You can confirm via the direct email backup below.',
      });
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setSubmissionResult(null);
    setCurrentStep(1);
    setName('');
    setEmail('');
    setOrganization('');
    setWebsiteUrl('');
    setMessage('');
    setCustomBudgetValue('');
    setIncludeMaintenance(false);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-200 overflow-hidden"
      style={{
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-text-primary)',
        borderColor: 'var(--theme-border)',
      }}
    >
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-t from-[#F3264B]/10 via-transparent to-transparent rounded-full blur-[170px] pointer-events-none transform-gpu will-change-transform" />

      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#F3264B] uppercase tracking-wider font-semibold">
              <Terminal className="w-4 h-4" />
              <span>INDEX // 04 — SMART PROJECT INQUIRY SYSTEM</span>
            </div>
            <h2 className="font-display font-extrabold text-[clamp(2.4rem,6.6vw,4.65rem)] tracking-tight uppercase leading-[0.92]" style={{ color: 'var(--theme-text-primary)' }}>
              INITIATE YOUR BUILD. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3264B] via-[#FF2A44] to-[#8A8172]">
                QUALIFY YOUR TIMELINE.
              </span>
            </h2>
            <p className="font-space text-base sm:text-lg leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
              Step into high-velocity digital craftsmanship. Share your project requirements to receive a guaranteed fixed-price scope proposal within 24 hours.
            </p>
          </div>

          {/* Direct Studio Contact Pill */}
          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <button
              onClick={handleCopyEmail}
              className="btn-tactile inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-xs sm:text-sm font-mono transition-all"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text-secondary)',
              }}
            >
              <Mail className="w-3.5 h-3.5 text-[#F3264B]" />
              <span>hello@valliancestudio.com</span>
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3 h-3" style={{ color: 'var(--theme-text-muted)' }} />}
            </button>
            <span className="text-xs sm:text-[13px] font-mono" style={{ color: 'var(--theme-text-muted)' }}>
              Avg. Scope Response Time: &lt; 24 Hours
            </span>
          </div>
        </div>

        {/* Wizard Multi-Step Interactive Progress Bar */}
        {!isSubmitted && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs sm:text-sm font-mono uppercase" style={{ color: 'var(--theme-text-muted)' }}>
              <span>Step 0{currentStep} of 04</span>
              <span style={{ color: 'var(--theme-text-primary)' }} className="font-semibold">
                {currentStep === 1 && '01 // Select Service & Market'}
                {currentStep === 2 && '02 // Budget & Desired Timeline'}
                {currentStep === 3 && '03 // Brand & Project Brief'}
                {currentStep === 4 && '04 // Scope Review & Confirmation'}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {[
                { num: 1, label: '01 Service', desc: 'Select Tier' },
                { num: 2, label: '02 Budget', desc: 'Timeline' },
                { num: 3, label: '03 Brief', desc: 'Scope Goals' },
                { num: 4, label: '04 Review', desc: 'Confirm' },
              ].map(({ num, label, desc }) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    sound.playClick(600);
                    setCurrentStep(num);
                  }}
                  className="group flex flex-col gap-1.5 text-left p-2.5 sm:p-3 rounded-xl transition-all cursor-pointer border"
                  style={{
                    backgroundColor: currentStep === num
                      ? (isDark ? '#1C1517' : '#FFF5F6')
                      : 'var(--theme-surface-elevated)',
                    borderColor: currentStep === num
                      ? '#F3264B'
                      : currentStep > num
                      ? 'var(--theme-border-strong)'
                      : 'var(--theme-border)',
                  }}
                  aria-label={`${label} — ${desc}`}
                >
                  <div
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentStep >= num
                        ? 'bg-[#F3264B] shadow-[0_0_10px_rgba(243,38,75,0.4)]'
                        : ''
                    }`}
                    style={{
                      backgroundColor: currentStep >= num ? '#F3264B' : 'var(--theme-border)',
                    }}
                  />
                  <div className="flex items-center justify-between pt-0.5">
                    <span
                      className="font-mono text-xs sm:text-sm font-bold uppercase transition-colors"
                      style={{
                        color: currentStep === num ? '#F3264B' : 'var(--theme-text-primary)',
                      }}
                    >
                      {label}
                    </span>
                    {currentStep > num && <Check className="w-3 h-3 text-[#F3264B] shrink-0" />}
                  </div>
                  <span className="hidden sm:block text-[11px] font-mono leading-none" style={{ color: 'var(--theme-text-muted)' }}>
                    {desc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Form Container */}
        <div
          className="p-6 sm:p-10 rounded-3xl border shadow-2xl relative transition-colors duration-200"
          style={{
            backgroundColor: 'var(--theme-surface-card)',
            borderColor: 'var(--theme-border)',
          }}
        >
          {/* ============================================================== */}
          {/* SUCCESS SCREEN */}
          {/* ============================================================== */}
          {isSubmitted && submissionResult && (
            <div className="py-8 sm:py-12 text-center space-y-8 max-w-xl mx-auto animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-[#F3264B]/10 border border-[#F3264B]/40 flex items-center justify-center mx-auto text-[#F3264B]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-3">
                <span className="font-mono text-xs sm:text-sm text-[#F3264B] uppercase tracking-widest font-semibold block">
                  INQUIRY TRANSMITTED // {submissionResult.leadId}
                </span>
                <h3 className="font-display font-black text-3xl sm:text-[2.6rem] uppercase tracking-tight" style={{ color: 'var(--theme-text-primary)' }}>
                  Brief Received Successfully.
                </h3>
                <p className="text-base leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                  Thank you, <strong style={{ color: 'var(--theme-text-primary)' }}>{name}</strong>. Our lead partner is reviewing your requirements for <strong style={{ color: 'var(--theme-text-primary)' }}>{canonicalPrice.serviceName}</strong>. You will receive our formal proposal and milestone schedule within 24 hours.
                </p>
              </div>

              {/* Summary Card */}
              <div
                className="p-5 rounded-2xl border text-left text-xs sm:text-sm font-mono space-y-2.5"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}>
                  <span>Market Region:</span>
                  <span style={{ color: 'var(--theme-text-primary)' }}>{MARKETS[market].countryName} ({currencyCode})</span>
                </div>
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}>
                  <span>Baseline Scope:</span>
                  <span style={{ color: 'var(--theme-text-primary)' }}>{canonicalPrice.startingPrice}</span>
                </div>
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}>
                  <span>Optional Maintenance:</span>
                  <span className={includeMaintenance ? 'text-[#F3264B] font-bold' : ''} style={{ color: includeMaintenance ? '#F3264B' : 'var(--theme-text-primary)' }}>
                    {includeMaintenance ? `Added (${canonicalPrice.optionalMaintenance})` : 'Not selected ($0)'}
                  </span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--theme-text-muted)' }}>
                  <span>Target Budget:</span>
                  <span style={{ color: 'var(--theme-text-primary)' }}>{finalBudgetText}</span>
                </div>
              </div>

              {submissionResult.warning && (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 text-left space-y-2">
                  <p>{submissionResult.warning}</p>
                  {submissionResult.mailtoFallback && (
                    <a
                      href={submissionResult.mailtoFallback}
                      className="inline-flex items-center gap-1.5 text-white underline font-mono text-[11px]"
                    >
                      <span>Click here to open pre-filled backup email ↗</span>
                    </a>
                  )}
                </div>
              )}

              <button
                onClick={resetForm}
                className="btn-tactile px-8 py-3.5 rounded-full border font-mono text-xs sm:text-sm uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  color: 'var(--theme-text-primary)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                Submit Another Project Brief
              </button>
            </div>
          )}

          {/* ============================================================== */}
          {/* ACTIVE WIZARD STEPS */}
          {/* ============================================================== */}
          {!isSubmitted && (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* STEP 1: SERVICE & MARKET SELECTION */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--theme-border)' }}>
                    <div>
                      <h3 className="font-display font-bold text-xl sm:text-[1.7rem] uppercase" style={{ color: 'var(--theme-text-primary)' }}>
                        Choose Your Project Discipline
                      </h3>
                      <p className="text-sm sm:text-base mt-0.5" style={{ color: 'var(--theme-text-muted)' }}>
                        Select the primary package or capability you need architected.
                      </p>
                    </div>

                    {/* Regional Market Selector inside Form */}
                    <div
                      className="inline-flex p-1 rounded-full border shrink-0"
                      style={{
                        backgroundColor: 'var(--theme-surface-elevated)',
                        borderColor: 'var(--theme-border)',
                      }}
                    >
                      {(['US', 'UK'] as Market[]).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            sound.playClick(600);
                            setMarket(m);
                          }}
                          className={`btn-tactile px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                            market === m
                              ? 'bg-[#E01A40] text-white font-bold shadow-[0_0_12px_rgba(224,26,64,0.4)]'
                              : 'hover:opacity-80'
                          }`}
                          style={{
                            color: market === m ? '#FFFFFF' : 'var(--theme-text-secondary)',
                          }}
                        >
                          <span>{MARKETS[m].flag}</span>
                          <span>{m}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Category Filter Tabs */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {[
                      { id: 'all', label: 'All Solutions (8)' },
                      { id: 'Website', label: '01 Website Packages (4)' },
                      { id: 'AI Automation', label: '02 AI Automation (4)' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          sound.playClick(500);
                          setStep1Category(tab.id as typeof step1Category);
                        }}
                        className={`btn-tactile px-4 py-2 rounded-full text-xs sm:text-sm font-mono uppercase tracking-wider transition-all border ${
                          step1Category === tab.id
                            ? 'bg-[#E01A40] text-white border-[#E01A40] font-bold shadow-[0_0_15px_rgba(224,26,64,0.3)]'
                            : 'hover:opacity-80'
                        }`}
                        style={{
                          backgroundColor: step1Category === tab.id ? '#E01A40' : 'var(--theme-surface-elevated)',
                          color: step1Category === tab.id ? '#FFFFFF' : 'var(--theme-text-secondary)',
                          borderColor: step1Category === tab.id ? '#E01A40' : 'var(--theme-border)',
                        }}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredServices.map((service) => {
                      const isSelected = selectedServiceId === service.id;
                      const formattedPrice = service.price
                        ? `${currencySymbol}${service.price.toLocaleString()}`
                        : 'Custom quote';

                      return (
                        <div
                          key={service.id}
                          onClick={() => {
                            sound.playClick(600);
                            handleSelectService(service.id);
                          }}
                          className={`p-5 rounded-2xl cursor-pointer border text-left flex flex-col justify-between space-y-4 group pricing-card-interactive ${
                            isSelected
                              ? 'is-selected border-2 border-[#F3264B] shadow-[0_0_25px_rgba(243,38,75,0.25)] ring-2 ring-[#F3264B]/30'
                              : 'hover:border-[#F3264B]'
                          }`}
                          style={{
                            backgroundColor: isSelected
                              ? (isDark ? '#191516' : '#FFF5F6')
                              : 'var(--theme-surface-elevated)',
                            borderColor: isSelected ? '#F3264B' : 'var(--theme-border)',
                          }}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--theme-text-muted)' }}>
                                {service.category}
                              </span>
                              {isSelected ? (
                                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#F3264B] px-2 py-0.5 rounded-full bg-[#F3264B]/10 border border-[#F3264B]/30 flex items-center gap-1">
                                  <CheckCircle2 className="w-2.5 h-2.5" />
                                  <span>SELECTED</span>
                                </span>
                              ) : service.recommended ? (
                                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#F3264B] px-2 py-0.5 rounded-full bg-[#F3264B]/10 border border-[#F3264B]/30">
                                  POPULAR
                                </span>
                              ) : null}
                            </div>
                            <h4 className="font-display font-bold text-base sm:text-lg uppercase leading-tight" style={{ color: 'var(--theme-text-primary)' }}>
                              {service.name}
                            </h4>
                            <p className="text-xs sm:text-sm leading-snug line-clamp-2" style={{ color: 'var(--theme-text-secondary)' }}>
                              {service.tagline}
                            </p>
                          </div>

                          <div className="space-y-3 pt-3 border-t" style={{ borderColor: 'var(--theme-border)' }}>
                            <div className="flex items-baseline justify-between">
                              <span className="text-xs font-mono" style={{ color: 'var(--theme-text-muted)' }}>Baseline:</span>
                              <span className="font-display font-extrabold text-sm sm:text-base" style={{ color: 'var(--theme-text-primary)' }}>
                                {formattedPrice}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectService(service.id);
                                sound.playClick(700);
                                setCurrentStep(2);
                              }}
                              className={`w-full py-2.5 px-3 rounded-xl font-mono text-xs uppercase tracking-wider font-bold transition-all flex items-center justify-center gap-1.5 ${
                                isSelected
                                  ? 'bg-[#E01A40] text-white shadow-[0_0_12px_rgba(224,26,64,0.4)]'
                                  : 'border hover:bg-[#E01A40] hover:text-white hover:border-[#E01A40]'
                              }`}
                              style={{
                                backgroundColor: isSelected ? '#E01A40' : 'var(--theme-surface)',
                                color: isSelected ? '#FFFFFF' : 'var(--theme-text-primary)',
                                borderColor: isSelected ? '#E01A40' : 'var(--theme-border)',
                              }}
                            >
                              <span>{isSelected ? '✓ Selected — Continue →' : 'Select Tier & Continue →'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Active Selection Confirmation Pill & Advance Shortcut */}
                  <div
                    className="p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    style={{
                      backgroundColor: 'var(--theme-surface-card)',
                      borderColor: 'var(--theme-border-strong)',
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#E01A40] animate-pulse shrink-0" />
                      <div className="text-xs sm:text-sm font-mono">
                        <span style={{ color: 'var(--theme-text-muted)' }}>Current Selection: </span>
                        <strong style={{ color: 'var(--theme-text-primary)' }}>{activeService.name}</strong>
                        <span className="text-[#E01A40] font-bold ml-1.5">({canonicalPrice.startingPrice})</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick(700);
                        setCurrentStep(2);
                      }}
                      className="btn-tactile px-5 py-2.5 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-bold shadow-[0_0_15px_rgba(224,26,64,0.35)] flex items-center justify-center gap-1.5 shrink-0"
                    >
                      <span>Continue with {activeService.name}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Optional Maintenance Add-on Toggle Card (Defaulted to Unselected) */}
                  <div
                    onClick={() => {
                      sound.playClick(600);
                      setIncludeMaintenance(!includeMaintenance);
                    }}
                    className={`btn-tactile p-4 sm:p-5 rounded-2xl border cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                      includeMaintenance
                        ? 'border-[#F3264B] shadow-[0_0_15px_rgba(243,38,75,0.2)]'
                        : ''
                    }`}
                    style={{
                      backgroundColor: includeMaintenance
                        ? (isDark ? '#1A1416' : '#FFF9FA')
                        : 'var(--theme-surface-elevated)',
                      borderColor: includeMaintenance ? '#F3264B' : 'var(--theme-border)',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        id="include-maintenance-checkbox"
                        type="checkbox"
                        aria-label="Add Optional Studio Care &amp; Maintenance Plan"
                        checked={includeMaintenance}
                        onChange={() => {}} // Controlled via card click
                        className="mt-1 w-4 h-4 accent-[#E01A40] rounded cursor-pointer"
                      />
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs sm:text-sm font-bold uppercase" style={{ color: 'var(--theme-text-primary)' }}>
                            Add Optional Studio Care &amp; Maintenance Plan
                          </span>
                          <span className="px-2 py-0.2 rounded-full text-xs font-mono bg-white/10" style={{ color: 'var(--theme-text-muted)' }}>
                            Optional
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                          Proactive uptime observability, routine framework updates, automated backups, and sub-second performance tuning. (Defaults to unselected).
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0 pl-7 sm:pl-0">
                      <div className="font-display font-black text-base sm:text-lg text-[#F3264B]">
                        +{currencySymbol}{OPTIONAL_MAINTENANCE.price[market]}/mo
                      </div>
                      <span className="text-xs font-mono" style={{ color: 'var(--theme-text-muted)' }}>
                        Billed monthly after launch
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: BUDGET & TIMELINE */}
              {currentStep === 2 && (
                <div className="space-y-8 animate-fadeIn">
                  {/* Selected Package Banner + Instant Quick Switcher */}
                  <div
                    className="p-5 rounded-2xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-all"
                    style={{
                      backgroundColor: 'var(--theme-surface-elevated)',
                      borderColor: 'var(--theme-border)',
                    }}
                  >
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#F3264B]/10 border border-[#F3264B]/30 flex items-center justify-center shrink-0 text-[#F3264B]">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#F3264B] font-bold">
                            Selected Package ({activeService.category})
                          </span>
                          {includeMaintenance && (
                            <span className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#F3264B]/10 text-[#F3264B] border border-[#F3264B]/30">
                              + Care Plan ({canonicalPrice.optionalMaintenance})
                            </span>
                          )}
                        </div>
                        <div className="flex items-baseline gap-2 mt-0.5">
                          <h4 className="font-display font-extrabold text-xl sm:text-2xl uppercase" style={{ color: 'var(--theme-text-primary)' }}>
                            {activeService.name}
                          </h4>
                          <span className="font-mono text-base font-bold text-[#F3264B]">
                            {canonicalPrice.startingPrice}
                          </span>
                        </div>
                        <p className="text-sm line-clamp-1" style={{ color: 'var(--theme-text-muted)' }}>
                          {activeService.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Quick Package Selector & Step 1 Back shortcut */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0" style={{ borderColor: 'var(--theme-border)' }}>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-mono uppercase" style={{ color: 'var(--theme-text-muted)' }}>Switch Package:</span>
                        <select
                          aria-label="Switch selected pricing package"
                          value={selectedServiceId}
                          onChange={(e) => {
                            sound.playClick(600);
                            handleSelectService(e.target.value);
                          }}
                          className="select-tool-dropdown px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono focus:border-[#F3264B] focus:outline-none cursor-pointer"
                          style={{
                            backgroundColor: 'var(--theme-surface)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text-primary)',
                          }}
                        >
                          <optgroup label="Website Packages">
                            {websitePackages.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name} — {p.price[market] ? `${currencySymbol}${p.price[market].toLocaleString()}` : 'Custom quote'}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="AI Automation Solutions">
                            {aiServices.map((a) => (
                              <option key={a.id} value={a.id}>
                                {a.name} — {a.price[market] ? `${currencySymbol}${a.price[market].toLocaleString()}` : 'Custom quote'}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          sound.playClick(500);
                          setCurrentStep(1);
                        }}
                        className="btn-tactile px-3.5 py-2 mt-4 lg:mt-0 rounded-xl border text-xs sm:text-sm font-mono uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap hover:border-[#F3264B]"
                        style={{
                          backgroundColor: 'var(--theme-surface)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text-primary)',
                        }}
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-[#F3264B]" />
                        <span>Change Tier</span>
                      </button>
                    </div>
                  </div>

                  {/* 1-Click Interactive Tier Switcher Grid */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-mono">
                      <span className="uppercase tracking-wider font-semibold" style={{ color: 'var(--theme-text-primary)' }}>
                        Select Package / Tier (1-Click Switch):
                      </span>
                      <span style={{ color: 'var(--theme-text-muted)' }}>
                        {MARKETS[market].countryName} Tariffs ({currencyCode})
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                      {allServices.map((service) => {
                        const isSelected = selectedServiceId === service.id;
                        const formattedPrice = service.price
                          ? `${currencySymbol}${service.price.toLocaleString()}`
                          : 'Quote';
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => {
                              sound.playClick(600);
                              handleSelectService(service.id);
                            }}
                            className={`tier-switcher-btn btn-tactile p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                              isSelected
                                ? 'is-active bg-[#E01A40] text-white border-[#E01A40] font-bold shadow-[0_0_15px_rgba(224,26,64,0.35)]'
                                : 'hover:border-[#E01A40]'
                            }`}
                            style={{
                              backgroundColor: isSelected ? '#E01A40' : 'var(--theme-surface-elevated)',
                              borderColor: isSelected ? '#E01A40' : 'var(--theme-border)',
                              color: isSelected ? '#FFFFFF' : 'var(--theme-text-primary)',
                            }}
                          >
                            <span className="text-[10px] font-mono uppercase tracking-wider block opacity-80">
                              {service.category === 'Website' ? 'WEB' : 'AI'}
                            </span>
                            <span className="font-display font-bold text-xs sm:text-[13px] leading-tight line-clamp-1 my-1">
                              {service.name.replace(' Website', '').replace(' System', '')}
                            </span>
                            <span className="font-mono text-xs sm:text-[13px] font-extrabold">
                              {formattedPrice}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pb-4 border-b" style={{ borderColor: 'var(--theme-border)' }}>
                    <h3 className="font-display font-bold text-xl sm:text-[1.7rem] uppercase" style={{ color: 'var(--theme-text-primary)' }}>
                      Investment Budget &amp; Delivery Schedule
                    </h3>
                    <p className="text-sm sm:text-base mt-0.5" style={{ color: 'var(--theme-text-muted)' }}>
                      Target budgets align engineering scope, animation depth, and team velocity.
                    </p>
                  </div>

                  {/* Budget Options */}
                  <div className="space-y-3">
                    <label className="text-xs sm:text-sm font-mono uppercase tracking-wider block font-semibold" style={{ color: 'var(--theme-text-primary)' }}>
                      Approximate Project Budget ({currencyCode} {currencySymbol})
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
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
                            className={`btn-tactile p-3.5 rounded-xl border text-center font-mono text-xs sm:text-sm transition-all ${
                              isSelected
                                ? 'bg-[#E01A40] text-white border-[#E01A40] font-bold shadow-[0_0_15px_rgba(224,26,64,0.35)]'
                                : 'hover:border-opacity-60'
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
                      <div className="pt-2 animate-fadeIn">
                        <input
                          id="custom-budget-input"
                          type="text"
                          aria-label={`Custom Budget Amount in ${currencyCode}`}
                          value={customBudgetValue}
                          onChange={(e) => setCustomBudgetValue(e.target.value)}
                          placeholder={`e.g. 8,500 or 12,000 ${currencyCode}`}
                          className="w-full sm:max-w-md p-3.5 rounded-xl border text-base focus:border-[#E01A40] focus:outline-none"
                          style={{
                            backgroundColor: 'var(--theme-surface-elevated)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text-primary)',
                          }}
                        />
                        {formErrors.budget && (
                          <p className="text-xs text-[#F3264B] mt-1 font-mono">{formErrors.budget}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Timeline Options */}
                  <div className="space-y-3">
                    <label className="text-xs sm:text-sm font-mono uppercase tracking-wider block font-semibold" style={{ color: 'var(--theme-text-primary)' }}>
                      Target Launch Window
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {timelineOptions.map((t) => {
                        const isSelected = selectedTimeline === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              sound.playClick(600);
                              setSelectedTimeline(t);
                            }}
                            className={`btn-tactile p-3.5 rounded-xl border text-left font-mono text-xs sm:text-sm transition-all ${
                              isSelected
                                ? 'border-[#F3264B] font-bold shadow-[0_0_15px_rgba(243,38,75,0.25)]'
                                : 'hover:border-opacity-60'
                            }`}
                            style={{
                              backgroundColor: isSelected
                                ? (isDark ? '#191516' : '#FFF5F6')
                                : 'var(--theme-surface-elevated)',
                              borderColor: isSelected ? '#F3264B' : 'var(--theme-border)',
                              color: isSelected ? '#F3264B' : 'var(--theme-text-secondary)',
                            }}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Preferred Contact Method */}
                  <div className="space-y-3">
                    <label className="text-xs sm:text-sm font-mono uppercase tracking-wider block font-semibold" style={{ color: 'var(--theme-text-primary)' }}>
                      Preferred Communication Mode
                    </label>
                    <div className="grid grid-cols-3 gap-3 max-w-lg">
                      {[
                        { id: 'email', label: 'Email Only' },
                        { id: 'call', label: 'Google Meet / Call' },
                        { id: 'whatsapp', label: 'WhatsApp / DM' },
                      ].map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => {
                            sound.playClick(600);
                            setPreferredContact(mode.id as typeof preferredContact);
                          }}
                          className={`btn-tactile p-3 rounded-xl border text-center font-mono text-xs sm:text-sm transition-all ${
                            preferredContact === mode.id
                              ? 'border-[#F3264B] font-bold text-[#F3264B]'
                              : 'hover:opacity-80'
                          }`}
                          style={{
                            backgroundColor: preferredContact === mode.id
                              ? (isDark ? '#191516' : '#FFF5F6')
                              : 'var(--theme-surface-elevated)',
                            borderColor: preferredContact === mode.id ? '#F3264B' : 'var(--theme-border)',
                            color: preferredContact === mode.id ? '#F3264B' : 'var(--theme-text-muted)',
                          }}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: CONTACT & BRAND DETAILS */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b" style={{ borderColor: 'var(--theme-border)' }}>
                    <div>
                      <h3 className="font-display font-bold text-xl sm:text-[1.7rem] uppercase" style={{ color: 'var(--theme-text-primary)' }}>
                        Brand &amp; Contact Credentials
                      </h3>
                      <p className="text-sm sm:text-base mt-0.5" style={{ color: 'var(--theme-text-muted)' }}>
                        Where should we transmit your architectural scope and sprint timeline?
                      </p>
                    </div>
                    <div
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-mono shrink-0"
                      style={{
                        backgroundColor: 'var(--theme-surface-elevated)',
                        borderColor: 'var(--theme-border)',
                      }}
                    >
                      <span className="text-[#F3264B] font-bold">Tier:</span>
                      <span style={{ color: 'var(--theme-text-primary)' }}>{activeService.name}</span>
                      <span className="text-[#F3264B] font-bold">({canonicalPrice.startingPrice})</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="contact-full-name" className="text-xs sm:text-sm font-mono uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--theme-text-primary)' }}>
                        <User className="w-3.5 h-3.5 text-[#E01A40]" />
                        <span>Your Full Name *</span>
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Marcus Vance"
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

                    {/* Business Email */}
                    <div className="space-y-2">
                      <label htmlFor="contact-work-email" className="text-xs sm:text-sm font-mono uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--theme-text-primary)' }}>
                        <Mail className="w-3.5 h-3.5 text-[#E01A40]" />
                        <span>Work Email *</span>
                      </label>
                      <input
                        id="contact-work-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="marcus@company.com"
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

                    {/* Company */}
                    <div className="space-y-2">
                      <label htmlFor="contact-company-name" className="text-xs sm:text-sm font-mono uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--theme-text-primary)' }}>
                        <Building className="w-3.5 h-3.5 text-[#E01A40]" />
                        <span>Company / Brand Name *</span>
                      </label>
                      <input
                        id="contact-company-name"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g. Vance Dynamics or Stealther Inc."
                        className="w-full p-3.5 rounded-xl border text-base focus:border-[#E01A40] focus:outline-none"
                        style={{
                          backgroundColor: 'var(--theme-surface-elevated)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text-primary)',
                        }}
                      />
                      {formErrors.organization && (
                        <p className="text-xs text-[#E01A40] font-mono">{formErrors.organization}</p>
                      )}
                    </div>

                    {/* Website URL */}
                    <div className="space-y-2">
                      <label htmlFor="contact-website-url" className="text-xs sm:text-sm font-mono uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--theme-text-primary)' }}>
                        <Globe className="w-3.5 h-3.5 text-[#8A8172]" />
                        <span>Current Website URL (Optional)</span>
                      </label>
                      <input
                        id="contact-website-url"
                        type="url"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="https://example.com"
                        className="w-full p-3.5 rounded-xl border text-base focus:border-[#E01A40] focus:outline-none"
                        style={{
                          backgroundColor: 'var(--theme-surface-elevated)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text-primary)',
                        }}
                      />
                    </div>
                  </div>

                  {/* Project Brief */}
                  <div className="space-y-2">
                    <label htmlFor="contact-project-brief" className="text-xs sm:text-sm font-mono uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--theme-text-primary)' }}>
                      <MessageSquare className="w-3.5 h-3.5 text-[#E01A40]" />
                      <span>Project Brief &amp; Scope Objectives *</span>
                    </label>
                    <textarea
                      id="contact-project-brief"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Outline your core goals, key pages, aesthetic references, or specific automation required..."
                      className="w-full p-3.5 rounded-xl border text-base focus:border-[#F3264B] focus:outline-none resize-none"
                      style={{
                        backgroundColor: 'var(--theme-surface-elevated)',
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-text-primary)',
                      }}
                    />
                    {formErrors.message && (
                      <p className="text-xs text-[#F3264B] font-mono">{formErrors.message}</p>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 4: REVIEW SUMMARY & CONFIRMATION */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="pb-4 border-b" style={{ borderColor: 'var(--theme-border)' }}>
                    <h3 className="font-display font-bold text-xl sm:text-[1.7rem] uppercase" style={{ color: 'var(--theme-text-primary)' }}>
                      Confirm Project Specifications
                    </h3>
                    <p className="text-sm sm:text-base mt-0.5" style={{ color: 'var(--theme-text-muted)' }}>
                      Please review your commercial summary before transmission to our engineering partners.
                    </p>
                  </div>

                  {/* Summary Table */}
                  <div
                    className="p-6 rounded-2xl border divide-y text-xs sm:text-sm font-mono space-y-3"
                    style={{
                      backgroundColor: 'var(--theme-surface-elevated)',
                      borderColor: 'var(--theme-border)',
                    }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3">
                      <span style={{ color: 'var(--theme-text-muted)' }}>Market Region &amp; Currency:</span>
                      <span className="font-bold" style={{ color: 'var(--theme-text-primary)' }}>
                        {MARKETS[market].flag} {MARKETS[market].countryName} ({currencyCode} • {currencySymbol})
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3">
                      <span style={{ color: 'var(--theme-text-muted)' }}>Selected Service Package:</span>
                      <span className="font-bold" style={{ color: 'var(--theme-text-primary)' }}>{canonicalPrice.serviceName}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3">
                      <span style={{ color: 'var(--theme-text-muted)' }}>Starting Investment:</span>
                      <span className="font-bold" style={{ color: 'var(--theme-text-primary)' }}>{canonicalPrice.startingPrice}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3">
                      <span style={{ color: 'var(--theme-text-muted)' }}>Optional Monthly Care Plan:</span>
                      <span className={includeMaintenance ? 'font-bold text-[#F3264B]' : 'font-medium'} style={{ color: includeMaintenance ? '#F3264B' : 'var(--theme-text-primary)' }}>
                        {includeMaintenance ? `Added (${canonicalPrice.optionalMaintenance})` : 'Not Selected ($0/mo)'}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3">
                      <span style={{ color: 'var(--theme-text-muted)' }}>Indicated Budget:</span>
                      <span className="font-bold" style={{ color: 'var(--theme-text-primary)' }}>{finalBudgetText}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3">
                      <span style={{ color: 'var(--theme-text-muted)' }}>Target Delivery:</span>
                      <span className="font-bold" style={{ color: 'var(--theme-text-primary)' }}>{selectedTimeline}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pt-3">
                      <span style={{ color: 'var(--theme-text-muted)' }}>Point of Contact:</span>
                      <span style={{ color: 'var(--theme-text-primary)' }}>
                        {name} ({email}) • {organization}
                      </span>
                    </div>
                  </div>

                  {/* External Account & Ownership Disclosure Checkbox */}
                  <div
                    className="p-4 rounded-xl border space-y-2"
                    style={{
                      backgroundColor: 'var(--theme-surface-card)',
                      borderColor: 'var(--theme-border)',
                    }}
                  >
                    <label htmlFor="contact-account-notice" className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        id="contact-account-notice"
                        type="checkbox"
                        aria-label="Acknowledge external account and subscription direct ownership"
                        checked={acknowledgedAccountNotice}
                        onChange={(e) => setAcknowledgedAccountNotice(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#E01A40] rounded cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                        I understand that third-party API usage (e.g. OpenAI), cloud hosting, domain registrations, and platform subscriptions are paid separately and directly by our business, ensuring our team owns 100% of our external accounts.
                      </span>
                    </label>
                    {formErrors.notice && (
                      <p className="text-xs text-[#F3264B] font-mono pl-7">{formErrors.notice}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Wizard Navigation Buttons */}
              <div className="flex items-center justify-between pt-6 border-t" style={{ borderColor: 'var(--theme-border)' }}>
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    disabled={isSubmitting}
                    className="btn-tactile px-5 py-3 rounded-full border font-mono text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2"
                    style={{
                      backgroundColor: 'var(--theme-surface-elevated)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text-secondary)',
                    }}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="btn-tactile min-h-[48px] px-7 py-3 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-bold shadow-[0_0_20px_rgba(224,26,64,0.4)] flex items-center gap-2 active:scale-[0.97]"
                  >
                    <span>Continue to Step 0{currentStep + 1}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-tactile min-h-[48px] px-8 py-3.5 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-bold shadow-[0_0_30px_rgba(224,26,64,0.45)] flex items-center gap-2 active:scale-[0.97] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Validating &amp; Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
