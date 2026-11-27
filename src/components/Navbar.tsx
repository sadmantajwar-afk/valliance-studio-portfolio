import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Terminal, Sun, Moon } from 'lucide-react';
import { sound } from '../utils/audio';
import { LogoBadge } from './Logo';
import { useMarket, Market, MARKETS } from '../utils/geoPricing';
import { useTheme } from '../utils/theme';
import { triggerBookingCall } from '../config/studio';
import { m, AnimatePresence } from 'framer-motion';
import { usePath } from '../utils/router';

interface NavbarProps {
  onOpenContact: () => void;
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { market, setMarket } = useMarket();
  const { isDark, toggleTheme } = useTheme();
  const path = usePath();

  useEffect(() => {
    let lastScrolled = false;
    const handleScroll = () => {
      const scrolled = window.scrollY > 40;
      if (scrolled !== lastScrolled) {
        lastScrolled = scrolled;
        setIsScrolled(scrolled);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Lock body scroll & listen to Escape key when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setMobileMenuOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'unset';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const handleToggleTheme = () => {
    sound.playClick(850);
    toggleTheme();
  };

  const toggleMarket = () => {
    sound.playClick(700);
    const nextMarket: Market = market === 'US' ? 'UK' : 'US';
    setMarket(nextMarket);
  };

  const navLinks = [
    { label: 'Services', href: '/services', number: '01' },
    { label: 'Work', href: '/work', number: '02' },
    { label: 'Pricing', href: '/pricing', number: '03' },
    { label: 'About', href: '/about', number: '04' },
    { label: 'Contact', href: '/contact', number: '05' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 transform-gpu ${
          isScrolled
            ? 'py-3 backdrop-blur-xl border-b shadow-lg'
            : 'py-6 bg-transparent'
        }`}
        style={
          isScrolled
            ? {
                backgroundColor: 'var(--theme-glass-bg)',
                borderColor: 'var(--theme-border)',
              }
            : {}
        }
      >
        <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Official Logo Lockup */}
            <a
              href="/"
              onClick={() => sound.playClick(900)}
              aria-label="Valliance Studio home"
              className="group flex items-center gap-3 focus:outline-none min-h-[44px]"
              data-cursor="hover"
            >
              <span className="block transition-transform duration-500 group-hover:rotate-[360deg]">
                <LogoBadge className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow-[0_0_14px_rgba(243,38,75,0.35)]" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display font-black text-[17px] tracking-[-0.02em] uppercase transition-colors group-hover:text-[#E01A40]" style={{ color: 'var(--theme-text-primary)' }}>
                  Valliance
                </span>
                <span className="font-mono text-[8.5px] tracking-[0.34em] uppercase mt-[3px]" style={{ color: 'var(--theme-text-muted)' }}>
                  Studio
                </span>
              </span>
            </a>

            {/* Desktop Center Navigation */}
            <nav
              className="hidden lg:flex items-center gap-1 glass-panel px-4 py-1.5 rounded-full border transition-colors"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
              }}
            >
              {navLinks.map((link) => {
                const active = path === link.href;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => sound.playClick(600)}
                    onMouseEnter={() => sound.playHover()}
                    aria-current={active ? 'page' : undefined}
                    className="relative px-3.5 py-1.5 text-xs sm:text-[13px] font-mono uppercase tracking-wider rounded-full transition-colors duration-200 hover:text-[#FF4D6D]"
                    style={{ color: active ? '#FFFFFF' : 'var(--theme-text-secondary)' }}
                    data-cursor="hover"
                  >
                    {active && (
                      <m.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-[#E01A40] shadow-[0_0_18px_rgba(224,26,64,0.45)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">
                      <span className="mr-1 text-[11px] opacity-60">{link.number}</span>
                      {link.label}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Right Action Bar */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Theme Toggle Button: Sun for light mode, Moon for dark mode */}
              <button
                type="button"
                onClick={handleToggleTheme}
                className="btn-tactile min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full border transition-all duration-200 hover:border-[#F3264B]/50"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text-primary)',
                }}
                title={isDark ? 'Dark Mode Active (Click to switch to Light Mode)' : 'Light Mode Active (Click to switch to Dark Mode)'}
                aria-label={isDark ? 'Dark Mode (Moon icon). Click to switch to Light Mode' : 'Light Mode (Sun icon). Click to switch to Dark Mode'}
              >
                {isDark ? (
                  <Moon className="w-4 h-4 text-[#F3264B] hover:-rotate-12 transition-transform" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-500 hover:rotate-45 transition-transform" />
                )}
              </button>

              {/* Country & Currency Selector Switcher */}
              <button
                type="button"
                onClick={toggleMarket}
                className="btn-tactile inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full border text-xs sm:text-[13px] font-mono transition-all hover:border-[#E01A40]/40 hover:bg-[#E01A40]/10"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text-primary)',
                }}
                title={`Switch pricing region (currently ${MARKETS[market].countryName})`}
                aria-label={`${MARKETS[market].currencyCode} (${MARKETS[market].currency}) — Switch region from ${MARKETS[market].countryName}`}
              >
                <span className="text-sm">{MARKETS[market].flag}</span>
                <span className="font-bold text-xs">{MARKETS[market].currencyCode}</span>
                <span className="text-[11px]" style={{ color: 'var(--theme-text-muted)' }}>({MARKETS[market].currency})</span>
              </button>

              {/* Primary Booking CTA */}
              <button
                onClick={() => {
                  sound.playClick(800);
                  triggerBookingCall(onOpenContact);
                }}
                className="btn-tactile hidden sm:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(224,26,64,0.4)] active:scale-[0.97] whitespace-nowrap"
                data-cursor="hover"
              >
                <span>Book a free 15-min call</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </button>

              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => {
                  sound.playClick(500);
                  setMobileMenuOpen(!mobileMenuOpen);
                }}
                className="btn-tactile lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border transition-colors active:scale-[0.97]"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text-primary)',
                }}
                aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer — unmounted when closed so hidden controls cannot trap focus */}
      <AnimatePresence>
      {mobileMenuOpen && (
        <m.div
          initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
          animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0%)' }}
          exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
          transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          className="fixed inset-0 z-40 backdrop-blur-2xl flex flex-col justify-between p-6 pt-24 pb-[calc(1.5rem+env(safe-area-inset-bottom))] lg:hidden overflow-y-auto"
          style={{
            backgroundColor: isDark ? 'rgba(8, 9, 11, 0.98)' : 'rgba(245, 243, 237, 0.98)',
            color: 'var(--theme-text-primary)',
          }}
        >
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b text-xs font-mono" style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}>
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#F3264B]" />
              <span>NAVIGATION MATRIX</span>
            </div>

            <div className="flex items-center gap-2">
              {/* Mobile Theme Toggle */}
              <button
                onClick={handleToggleTheme}
                className="p-1.5 rounded-full border flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                }}
                aria-label="Toggle Theme"
              >
                {isDark ? (
                  <Moon className="w-3.5 h-3.5 text-[#F3264B]" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                )}
              </button>

              {/* Mobile Market Selector */}
              <button
                onClick={toggleMarket}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text-primary)',
                }}
              >
                <span>{MARKETS[market].flag}</span>
                <span className="font-bold">{MARKETS[market].currencyCode}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            {navLinks.map((link, idx) => (
              <m.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 + idx * 0.05, ease: [0.23, 1, 0.32, 1], duration: 0.4 }}
                aria-current={path === link.href ? 'page' : undefined}
                onClick={() => {
                  sound.playClick(600);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between min-h-[48px] py-2.5 border-b hover:text-[#F3264B] transition-colors"
                style={{
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text-primary)',
                }}
              >
                <span className="font-display text-2xl font-bold tracking-tight">
                  {link.label}
                </span>
                <span className="font-mono text-xs" style={{ color: path === link.href ? '#FF4D6D' : 'var(--theme-text-muted)' }}>0{idx + 1}</span>
              </m.a>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="flex items-center justify-between text-xs font-mono" style={{ color: 'var(--theme-text-secondary)' }}>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F3264B] animate-pulse" />
              STUDIO ARCHIVE
            </span>
            <span className="text-[#F3264B]">OPEN FOR NEW BUILDS</span>
          </div>

          <button
            onClick={() => {
              sound.playClick(800);
              document.body.style.overflow = 'unset';
              setMobileMenuOpen(false);
              triggerBookingCall(onOpenContact);
            }}
            className="btn-tactile w-full min-h-[48px] flex items-center justify-center gap-2 py-3.5 bg-[#E01A40] text-white font-mono font-bold text-sm tracking-wider uppercase rounded-xl hover:bg-[#FF2A44] transition-colors active:scale-[0.97]"
          >
            <span>Book a free 15-min call</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        </m.div>
      )}
      </AnimatePresence>
    </>
  );
};
