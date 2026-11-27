import React, { useState } from 'react';
import { m } from 'framer-motion';
import { Globe, Mic, Workflow, TrendingUp } from 'lucide-react';
import { sound } from '../utils/audio';

// Illustrative stacked-growth model — shapes only, deliberately no numbers (no invented stats).
const W = 400;
const H = 220;
const N = 40; // fixed point count so framer can interpolate `d` between states

const LAYERS = [
  { id: 'web', label: 'Website', Icon: Globe, start: 40, height: 45, fill: 'rgba(255,77,109,0.22)', stroke: '#FF8FA3', desc: 'Get found, look credible, turn visitors into enquiries.' },
  { id: 'auto', label: 'Automation', Icon: Workflow, start: 140, height: 55, fill: 'rgba(243,38,75,0.35)', stroke: '#FF4D6D', desc: 'Bookings, follow-ups and DMs run without you.' },
  { id: 'voice', label: 'AI Voice', Icon: Mic, start: 240, height: 70, fill: 'rgba(224,26,64,0.6)', stroke: '#F3264B', desc: 'Every call answered 24/7 — no lead left on voicemail.' },
] as const;

type LayerId = (typeof LAYERS)[number]['id'];

const STAGES = ['Today', 'Launch', 'Automate', '24/7', 'Scale'];

const xs = Array.from({ length: N + 1 }, (_, i) => (i / N) * W);
const base = (x: number) => 22 + (x / W) * 12;
// Each layer ramps in after its start point, then keeps compounding gently.
const contribution = (x: number, start: number, height: number) => {
  const t = Math.min(Math.max((x - start) / 90, 0), 1);
  const ramp = 1 - (1 - t) ** 3;
  return height * ramp * (1 + Math.max(x - start, 0) / (W * 2.2));
};

function buildStack(enabled: Set<LayerId>) {
  let below = xs.map(base);
  return LAYERS.map((layer) => {
    const top = xs.map((x, i) => below[i] + (enabled.has(layer.id) ? contribution(x, layer.start, layer.height) : 0));
    const pts = (ys: number[]) => xs.map((x, i) => `${x.toFixed(1)} ${(H - ys[i]).toFixed(1)}`);
    const area = `M ${pts(top).join(' L ')} L ${pts(below).reverse().join(' L ')} Z`;
    const line = `M ${pts(top).join(' L ')}`;
    below = top;
    return { ...layer, area, line, end: top[N] };
  });
}

const baselinePath = `M ${xs.map((x) => `${x.toFixed(1)} ${(H - base(x)).toFixed(1)}`).join(' L ')}`;

export const GrowthChart: React.FC<{ detailed?: boolean }> = ({ detailed = false }) => {
  const [enabled, setEnabled] = useState<Set<LayerId>>(() => new Set(LAYERS.map((l) => l.id)));
  const stack = buildStack(enabled);
  const topEnd = Math.max(...stack.map((s) => s.end));

  const toggle = (id: LayerId) => {
    sound.playClick(enabled.has(id) ? 500 : 800);
    setEnabled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const spring = { type: 'spring', stiffness: 120, damping: 20 } as const;

  return (
    <div className="w-full">
      <div
        className="relative rounded-3xl border p-4 sm:p-6 overflow-hidden"
        style={{ backgroundColor: 'var(--theme-surface-card)', borderColor: 'var(--theme-border-card)' }}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--theme-text-muted)' }}>
              Your growth stack
            </p>
            <p className="font-display text-lg sm:text-xl font-bold leading-tight" style={{ color: 'var(--theme-text-primary)' }}>
              Each system compounds the last.
            </p>
          </div>
          <span className="shrink-0 flex h-9 w-9 items-center justify-center rounded-xl bg-[#E01A40]/15 text-[#FF4D6D]">
            <TrendingUp className="h-4 w-4" />
          </span>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={`Illustrative growth curve with ${enabled.size ? [...enabled].map((id) => LAYERS.find((l) => l.id === id)!.label).join(', ') : 'no services'} enabled, rising above the status-quo baseline.`}
        >
          {/* grid */}
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="var(--theme-border)" strokeWidth="1" />
          ))}
          {STAGES.map((_, i) => (
            <line key={i} x1={(i / (STAGES.length - 1)) * W} x2={(i / (STAGES.length - 1)) * W} y1="0" y2={H} stroke="var(--theme-border)" strokeDasharray="2 4" />
          ))}

          {stack.map((s, i) => (
            <m.path
              key={`${s.id}-area`}
              initial={{ opacity: 0, d: s.area }}
              animate={{ d: s.area, opacity: 1 }}
              transition={{ d: spring, opacity: { duration: 0.6, delay: 0.3 + i * 0.2 } }}
              fill={s.fill}
            />
          ))}
          {stack.map((s, i) => (
            <m.path
              key={`${s.id}-line`}
              initial={{ pathLength: 0, d: s.line }}
              animate={{ d: s.line, pathLength: 1, opacity: enabled.has(s.id) ? 1 : 0 }}
              transition={{ d: spring, opacity: { duration: 0.3 }, pathLength: { duration: 1.4, delay: 0.2 + i * 0.2, ease: 'easeOut' } }}
              fill="none"
              stroke={s.stroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ))}

          {/* status quo */}
          <path d={baselinePath} fill="none" stroke="var(--theme-text-faint)" strokeWidth="1.5" strokeDasharray="5 5" />

          {/* service kick-in markers */}
          {LAYERS.map((l) => (
            <m.circle
              key={`${l.id}-mark`}
              cx={l.start}
              cy={H - base(l.start)}
              r="4"
              fill={l.stroke}
              animate={{ scale: enabled.has(l.id) ? 1 : 0 }}
              transition={spring}
              style={{ originX: `${l.start}px`, originY: `${H - base(l.start)}px` }}
            />
          ))}

          {/* live tip of the curve */}
          <m.g animate={{ y: H - topEnd }} initial={{ y: H - base(W) }} transition={spring}>
            <m.circle cx={W} cy="0" r="10" fill="#F3264B" opacity="0.25" animate={{ scale: [1, 1.8, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ originX: `${W}px`, originY: '0px' }} />
            <circle cx={W} cy="0" r="4.5" fill="#F3264B" stroke="var(--theme-surface-card)" strokeWidth="2" />
          </m.g>
        </svg>

        <div className="mt-2 flex justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-wider" style={{ color: 'var(--theme-text-muted)' }}>
          {STAGES.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--theme-text-faint)' }}>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 border-t border-dashed" style={{ borderColor: 'var(--theme-text-faint)' }} /> Status quo
          </span>
          <span>Illustrative — not a forecast</span>
        </div>
      </div>

      {/* service toggles */}
      <div className={`mt-3 grid gap-2 ${detailed ? 'sm:grid-cols-3' : 'grid-cols-3'}`}>
        {LAYERS.map(({ id, label, Icon, stroke, desc }) => {
          const on = enabled.has(id);
          return (
            <m.button
              key={id}
              type="button"
              onClick={() => toggle(id)}
              aria-pressed={on}
              whileTap={{ scale: 0.96 }}
              className={`btn-tactile min-h-[44px] rounded-2xl border text-left transition-colors ${detailed ? 'p-4' : 'px-2.5 py-2 sm:px-3'}`}
              style={{
                backgroundColor: on ? 'rgba(224,26,64,0.10)' : 'var(--theme-surface-elevated)',
                borderColor: on ? stroke : 'var(--theme-border)',
              }}
              data-cursor="hover"
            >
              <span className="flex items-center gap-2">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-colors"
                  style={{ backgroundColor: on ? stroke : 'var(--theme-surface-accent)', color: on ? '#fff' : 'var(--theme-text-muted)' }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="font-display text-[13px] sm:text-sm font-bold truncate" style={{ color: 'var(--theme-text-primary)' }}>
                  {label}
                </span>
              </span>
              {detailed && (
                <span className="mt-2 block text-sm font-light leading-snug" style={{ color: 'var(--theme-text-secondary)' }}>
                  {desc}
                </span>
              )}
            </m.button>
          );
        })}
      </div>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-center" style={{ color: 'var(--theme-text-muted)' }}>
        Tap a service to see its effect
      </p>
    </div>
  );
};

export const GrowthSection: React.FC = () => (
  <section className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b" style={{ borderColor: 'var(--theme-border)' }}>
    <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-center">
      <div className="space-y-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--theme-accent-text)' }}>
          // Growth opportunities
        </span>
        <h1 className="font-display text-[clamp(2rem,5vw,3.6rem)] font-extrabold uppercase tracking-tight leading-[0.95]" style={{ color: 'var(--theme-text-primary)' }}>
          Stack the systems. Scale the business.
        </h1>
        <p className="max-w-md text-base font-light leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
          A website brings people in. Automation handles them without you. AI voice catches every call you'd otherwise miss. Switch each one on and see how they build on each other.
        </p>
      </div>
      <GrowthChart detailed />
    </div>
  </section>
);
