import React, { useRef } from 'react';
import { m, useMotionTemplate, useMotionValue, useSpring, type HTMLMotionProps } from 'framer-motion';

const EASE = [0.23, 1, 0.32, 1] as const;

/** Fade-and-rise once when scrolled into view. */
export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className,
}) => (
  <m.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.7, ease: EASE, delay }}
  >
    {children}
  </m.div>
);

/** Word-by-word blur-in headline (21st.dev "blur text" pattern). */
export const TextReveal: React.FC<{ text: string; className?: string; wordClassName?: string; delay?: number }> = ({
  text,
  className,
  wordClassName = '',
  delay = 0,
}) => (
  <span className={className}>
    <span className="sr-only">{text}</span>
    {text.split(' ').map((word, i) => (
      <m.span
        key={`${word}-${i}`}
        aria-hidden="true"
        className={`inline-block whitespace-pre ${wordClassName}`}
        initial={{ opacity: 0, y: '0.4em', filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, ease: EASE, delay: delay + i * 0.07 }}
      >
        {word}{' '}
      </m.span>
    ))}
  </span>
);

/** Card with a cursor-following crimson spotlight and lit border (21st.dev "spotlight card"). */
export const SpotlightCard: React.FC<HTMLMotionProps<'div'> & { children: React.ReactNode }> = ({
  children,
  className = '',
  style,
  ...rest
}) => {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(243,38,75,0.16), transparent 70%)`;
  const ring = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(243,38,75,0.7), transparent 70%)`;

  return (
    <m.div
      {...rest}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        x.set(-400);
        y.set(-400);
      }}
      // named variants so children can react to hover with their own rest/hover variants
      variants={{ rest: { y: 0 }, hover: { y: -4 } }}
      initial="rest"
      animate="rest"
      whileHover="hover"
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`group relative overflow-hidden rounded-3xl border ${className}`}
      style={{
        backgroundColor: 'var(--theme-surface-card)',
        borderColor: 'var(--theme-border-card)',
        ...style,
      }}
    >
      {/* border light: masked to a 1px ring */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: ring,
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </m.div>
  );
};

/** Element that leans toward the cursor on hover. */
export const Magnetic: React.FC<{ children: React.ReactNode; strength?: number; className?: string }> = ({
  children,
  strength = 0.3,
  className = 'inline-block',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });

  return (
    <m.div
      ref={ref}
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </m.div>
  );
};
