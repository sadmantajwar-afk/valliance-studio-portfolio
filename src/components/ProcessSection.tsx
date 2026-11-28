import React, { useState } from 'react';
import { Terminal, CheckCircle2, Clock, ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/projects';
import { sound } from '../utils/audio';
import { triggerBookingCall } from '../config/studio';

interface ProcessSectionProps {
  onOpenContact: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenContact }) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activeStep = PROCESS_STEPS[activeStepIndex] || PROCESS_STEPS[0];

  return (
    <section
      id="process"
      className="defer-render relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b transition-colors duration-200"
      style={{
        backgroundColor: 'var(--theme-bg-deep)',
        color: 'var(--theme-text-primary)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="space-y-3">
            <div
              className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-accent-text)' }}
            >
              <Terminal className="w-4 h-4" />
              <span>HOW IT WORKS // 4-STEP DELIVERY</span>
            </div>
            <h2
              className="font-display font-extrabold text-[clamp(2rem,5.5vw,3.75rem)] tracking-tight uppercase leading-[0.95]"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              A SIMPLE,{' '}
              <span
                className="font-serif-italic font-normal text-[1.12em] px-1"
                style={{ color: 'var(--theme-accent-text)' }}
              >
                transparent process.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base lg:max-w-md leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
            Essential sites ship in 5–7 days; Signature builds, stores, and AI voice pipelines run on clear 2–5 week sprints.
          </p>
        </div>

        {/* Desktop: 4 Stepped Ascending Cards with SVG Connector Curve */}
        <div className="relative pt-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            className="hidden lg:block absolute inset-x-0 top-10 w-full h-36 pointer-events-none z-0 opacity-45"
          >
            <path
              d="M 110 135 C 260 135, 300 95, 440 95 C 580 95, 620 55, 760 55 C 900 55, 950 22, 1090 22"
              fill="none"
              stroke="url(#process-curve-grad)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <defs>
              <linearGradient id="process-curve-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9E9587" stopOpacity="0.4" />
                <stop offset="60%" stopColor="#F3264B" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#E01A40" stopOpacity="1" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10 border-l-2 pl-5 ml-2 space-y-3 lg:border-l-0 lg:pl-0 lg:ml-0 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-4 lg:items-start" style={{ borderColor: 'rgba(224, 26, 64, 0.35)' }}>
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = idx === activeStepIndex;
              const isLaunchStep = idx === PROCESS_STEPS.length - 1;
              const desktopStepOffsets = ['lg:mt-14', 'lg:mt-9', 'lg:mt-4', 'lg:mt-0'];
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => {
                    sound.playClick(600 + idx * 80);
                    setActiveStepIndex(idx);
                  }}
                  className={`btn-tactile w-full p-4 sm:p-5 rounded-2xl border text-left transition-all relative cursor-pointer ${
                    desktopStepOffsets[idx] || ''
                  } ${
                    isSelected ? 'border-[#E01A40] shadow-[0_0_24px_rgba(224,26,64,0.22)]' : 'hover:border-[#E01A40]/70 hover:-translate-y-1'
                  }`}
                  style={{
                    backgroundColor: isSelected
                      ? '#0C0D10'
                      : isLaunchStep
                      ? 'var(--theme-surface-card)'
                      : 'var(--theme-surface-elevated)',
                    borderColor: isSelected ? '#E01A40' : 'var(--theme-border-card)',
                    color: isSelected ? '#F5F3ED' : 'var(--theme-text-primary)',
                  }}
                >
                  {/* Mobile timeline node */}
                  <span
                    aria-hidden="true"
                    className={`lg:hidden absolute -left-[27px] top-6 w-3 h-3 rounded-full border-2 ${
                      isSelected ? 'bg-[#E01A40] border-[#E01A40]' : 'bg-[#08090B] border-[#F3264B]'
                    }`}
                  />
                  {isSelected && <div className="absolute top-0 left-3 right-3 h-0.5 rounded-full bg-[#E01A40]" />}

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-xs font-bold block"
                        style={{ color: isSelected ? '#FF4D6D' : 'var(--theme-accent-text)' }}
                      >
                        STEP {step.step}
                      </span>
                      <span
                        className="font-mono text-[11px] px-2 py-0.5 rounded-full border"
                        style={{
                          borderColor: isSelected ? 'rgba(255,255,255,0.16)' : 'var(--theme-border)',
                          color: isSelected ? '#CFC8BA' : 'var(--theme-text-muted)',
                        }}
                      >
                        {step.duration}
                      </span>
                    </div>
                    <div className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight">
                      {step.name}
                    </div>
                    <p
                      className="text-xs leading-snug line-clamp-2"
                      style={{ color: isSelected ? '#CFC8BA' : 'var(--theme-text-secondary)' }}
                    >
                      {step.phase}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detail */}
        <div
          className="p-6 sm:p-8 rounded-2xl border space-y-6"
          style={{
            backgroundColor: 'var(--theme-surface-card)',
            borderColor: 'var(--theme-border-card)',
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b" style={{ borderColor: 'var(--theme-border)' }}>
            <div className="space-y-1.5">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E01A40]/15 border border-[#E01A40]/30 text-xs font-mono uppercase tracking-wider font-semibold"
                style={{ color: 'var(--theme-accent-text)' }}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{activeStep.duration}</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight" style={{ color: 'var(--theme-text-primary)' }}>
                {activeStep.name} — {activeStep.phase}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => {
                sound.playChime();
                triggerBookingCall(onOpenContact);
              }}
              className="btn-tactile inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs uppercase tracking-wider font-bold whitespace-nowrap self-start md:self-auto"
            >
              <span>Book a free 15-min call</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="lg:col-span-7 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
              {activeStep.description}
            </p>
            <div className="lg:col-span-5 grid grid-cols-1 gap-2">
              {activeStep.deliverables.map((detail) => (
                <div
                  key={detail}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm"
                  style={{
                    backgroundColor: 'var(--theme-surface-elevated)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-secondary)',
                  }}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-accent-text)' }} />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
