import React from 'react';

export const Marquee: React.FC = () => {
  const track = [
    'WEBSITES FROM $500',
    '5–7 DAY TURNAROUND',
    'CUSTOM E-COMMERCE',
    '24/7 AI VOICE RECEPTIONISTS',
    'APPOINTMENT BOOKING BOTS',
    'LEAD QUALIFICATION AGENTS',
  ];

  return (
    <section
      aria-label="Core Capabilities"
      className="relative py-4 border-y overflow-hidden select-none transition-colors duration-200"
      style={{
        backgroundColor: 'var(--theme-bg-deep)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="relative flex overflow-x-hidden py-1">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {track.concat(track).map((item, idx) => (
            <div key={`t1-${idx}`} className="flex items-center mx-4 sm:mx-6 gap-4 sm:gap-6 shrink-0">
              <span
                className="font-display font-extrabold text-xl sm:text-3xl tracking-tight uppercase"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {item}
              </span>
              <span className="w-2 h-2 bg-[#F3264B] rotate-45 inline-block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
