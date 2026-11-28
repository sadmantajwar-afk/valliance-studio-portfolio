import React, { useState } from 'react';
import { PhoneCall, CalendarCheck, UserCheck, ArrowUpRight, Terminal, Check } from 'lucide-react';
import { sound } from '../utils/audio';
import { triggerBookingCall } from '../config/studio';

interface AiAgentsSectionProps {
  onOpenContact: () => void;
}

const SCENARIOS = [
  {
    id: 'hvac',
    label: 'HVAC & Home Services',
    role: '24/7 AI Receptionist',
    trigger: 'After-hours emergency call at 10:40 PM',
    steps: [
      'AI answers on first ring with your company greeting & checks zip code',
      'Collects issue details (no AC / furnace fault), urgency, and homeowner contact',
      'Books next open technician slot in calendar & sends SMS confirmation',
    ],
  },
  {
    id: 'restaurant',
    label: 'Restaurants & Hospitality',
    role: 'Reservation & Info Bot',
    trigger: 'Friday rush phone & Instagram inquiry',
    steps: [
      'Answers menu, allergen, parking, and private-dining questions instantly',
      'Books table reservations or sends direct ordering link via SMS/WhatsApp',
      'Frees front-of-house staff during peak dinner service',
    ],
  },
  {
    id: 'booking',
    label: 'Booking & E-Commerce',
    role: 'Lead Qualification Agent',
    trigger: 'Visitor clicks Instagram bio link on mobile',
    steps: [
      'Qualifies service type, timeline, or product sizing questions in seconds',
      'Routes high-intent leads directly into Cal.com / CRM / WhatsApp',
      'Captures email & UTM source even when visitors browse outside business hours',
    ],
  },
];

export const AiAgentsSection: React.FC<AiAgentsSectionProps> = ({ onOpenContact }) => {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('hvac');
  const activeScenario = SCENARIOS.find((s) => s.id === activeScenarioId) || SCENARIOS[0];

  const capabilities = [
    {
      number: '01',
      title: '24/7 AI Receptionist',
      icon: PhoneCall,
      desc: 'Never send inbound callers to voicemail. Human-sounding voice AI answers calls around the clock, handles common questions, and escalates urgent requests.',
      bullets: ['Zero missed calls after hours', 'Natural call flow & interruption handling', 'Call transcripts emailed straight to you'],
    },
    {
      number: '02',
      title: 'Appointment Booking Bots',
      icon: CalendarCheck,
      desc: 'Convert phone callers and website visitors straight into confirmed calendar slots without manual back-and-forth texting.',
      bullets: ['Syncs with Google Calendar & Cal.com', 'Checks availability before confirming', 'Automated SMS / email reminders'],
    },
    {
      number: '03',
      title: 'Lead Qualification Agents',
      icon: UserCheck,
      desc: 'Filter out tire-kickers automatically across website chat, Instagram DMs, and inbound calls so you only hop on calls with qualified buyers.',
      bullets: ['Captures budget, scope & service area', 'Pushes clean summaries to CRM & WhatsApp', 'Works seamlessly on mobile browsers'],
    },
  ];

  return (
    <section
      id="ai-agents"
      className="defer-render relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b transition-colors duration-200"
      style={{
        backgroundColor: 'var(--theme-bg-deep)',
        color: 'var(--theme-text-primary)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="space-y-3 max-w-3xl">
            <div
              className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-accent-text)' }}
            >
              <Terminal className="w-4 h-4" />
              <span>AI VOICE AGENTS &amp; BUSINESS AUTOMATION</span>
            </div>
            <h2
              className="font-display font-extrabold text-[clamp(2rem,5.5vw,3.75rem)] tracking-tight uppercase leading-[0.96]"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              STOP MISSING CALLS.{' '}
              <span
                className="font-serif-italic font-normal text-[1.12em] px-1"
                style={{ color: 'var(--theme-accent-text)' }}
              >
                automate 24/7.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playChime();
              triggerBookingCall(onOpenContact);
            }}
            className="btn-tactile inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-bold shadow-[0_0_20px_rgba(224,26,64,0.3)] whitespace-nowrap shrink-0"
          >
            <span>Book a free 15-min call</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Core Agent Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="interactive-card p-6 rounded-2xl border space-y-4 flex flex-col justify-between transition-all hover:border-[#E01A40]/70 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(224,26,64,0.16)] cursor-pointer"
                style={{
                  backgroundColor: 'var(--theme-surface-card)',
                  borderColor: 'var(--theme-border-card)',
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold" style={{ color: 'var(--theme-accent-text)' }}>
                      AUTONOMOUS AGENT
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#E01A40]/15 border border-[#E01A40]/30 flex items-center justify-center">
                      <Icon className="w-4 h-4" style={{ color: 'var(--theme-accent-text)' }} />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-xl uppercase tracking-tight" style={{ color: 'var(--theme-text-primary)' }}>
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                    {cap.desc}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t text-xs sm:text-sm" style={{ borderColor: 'var(--theme-border)' }}>
                  {cap.bullets.map((b) => (
                    <div key={b} className="flex items-start gap-2" style={{ color: 'var(--theme-text-secondary)' }}>
                      <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--theme-accent-text)' }} />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact Interactive Example Workflow Strip */}
        <div
          className="p-5 sm:p-6 rounded-2xl border space-y-5"
          style={{
            backgroundColor: 'var(--theme-surface-card)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider font-bold block" style={{ color: 'var(--theme-accent-text)' }}>
                EXAMPLE WORKFLOW ARCHITECTURE
              </span>
              <p className="text-sm mt-0.5" style={{ color: 'var(--theme-text-muted)' }}>
                Preview how our voice &amp; booking automations handle real business inquiries:
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SCENARIOS.map((sc) => {
                const isActive = sc.id === activeScenarioId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      sound.playClick(650);
                      setActiveScenarioId(sc.id);
                    }}
                    className={`btn-tactile min-h-[40px] px-3.5 py-2 rounded-full border font-mono text-xs uppercase tracking-wider transition-all ${
                      isActive ? 'bg-[#E01A40] text-white border-[#E01A40] font-bold' : ''
                    }`}
                    style={{
                      backgroundColor: isActive ? '#E01A40' : 'var(--theme-surface-elevated)',
                      borderColor: isActive ? '#E01A40' : 'var(--theme-border)',
                      color: isActive ? '#FFFFFF' : 'var(--theme-text-secondary)',
                    }}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch text-xs sm:text-sm">
            <div
              className="p-4 rounded-xl border space-y-1"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <span className="font-mono text-xs uppercase font-bold block" style={{ color: 'var(--theme-accent-text)' }}>
                Trigger ({activeScenario.role})
              </span>
              <p style={{ color: 'var(--theme-text-primary)' }}>{activeScenario.trigger}</p>
            </div>

            {activeScenario.steps.map((step, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border space-y-1"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <span className="font-mono text-xs uppercase font-bold block" style={{ color: 'var(--theme-text-muted)' }}>
                  Step 0{i + 1}
                </span>
                <p style={{ color: 'var(--theme-text-secondary)' }}>{step}</p>
              </div>
            ))}
          </div>

          <div
            className="pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <p style={{ color: 'var(--theme-text-secondary)' }}>
              Every missed call or slow DM reply goes straight to a competitor. Launch this workflow for your business.
            </p>
            <button
              type="button"
              onClick={() => {
                sound.playChime();
                if (typeof window !== 'undefined') {
                  const targetServiceId = activeScenarioId === 'booking' ? 'ai_chatbot' : 'ai_voice';
                  window.dispatchEvent(
                    new CustomEvent('setInquiryPreset', {
                      detail: {
                        serviceId: targetServiceId,
                        brief: `Interested in ${activeScenario.role} workflow (${activeScenario.label}).`,
                        focusForm: true,
                      },
                    })
                  );
                }
                onOpenContact();
              }}
              className="btn-tactile inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs uppercase tracking-wider font-bold shrink-0"
            >
              <span>Quote {activeScenario.role}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
