import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Calendar, Mail, MessageCircle, Copy, Check } from 'lucide-react';
import { sound } from '../utils/audio';
import { LogoLockup } from './Logo';
import { openCookiePreferences } from './CookieConsent';
import {
  STUDIO_CONFIG,
  getMailtoUrl,
  getWhatsAppUrl,
  triggerBookingCall,
} from '../config/studio';

interface FooterProps {
  onOpenContact?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const whatsappUrl = getWhatsAppUrl();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    sound.playClick(800);
    navigator.clipboard.writeText(STUDIO_CONFIG.contactEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const scrollToTop = () => {
    sound.playClick(600);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookCall = () => {
    sound.playChime();
    const fallbackScroll = () => {
      if (onOpenContact) {
        onOpenContact();
        return;
      }
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };
    triggerBookingCall(fallbackScroll);
  };

  return (
    <footer
      className="relative rounded-t-[2rem] border-t pt-14 sm:pt-20 pb-24 md:pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        backgroundColor: '#0C0D10',
        color: '#F5F3ED',
        borderColor: 'rgba(255, 255, 255, 0.12)',
      }}
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto space-y-12 relative z-10">
        {/* Top Conversion Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-10 border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <div className="md:col-span-6 space-y-5">
            <LogoLockup />
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight text-[#F5F3ED] max-w-md">
              Ready for a site that{' '}
              <span className="font-serif-italic font-normal text-[1.15em] text-[#FF4D6D]">
                books &amp; converts?
              </span>
            </h2>
            <p className="text-sm sm:text-base max-w-md font-light leading-relaxed text-[#CFC8BA]">
              High-converting websites, online stores, 24/7 AI voice receptionists, and business automations — shipped directly with clear fixed quotes.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleBookCall}
                className="btn-tactile inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-bold shadow-[0_0_24px_rgba(224,26,64,0.35)] active:scale-[0.97]"
                data-cursor="hover"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a free 15-min call</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick(700)}
                  className="btn-tactile inline-flex items-center gap-2 min-h-[46px] px-5 py-3 rounded-full border font-mono text-xs sm:text-sm uppercase tracking-wider text-[#F5F3ED] hover:border-[#FF4D6D]"
                  style={{
                    backgroundColor: '#15161B',
                    borderColor: 'rgba(255, 255, 255, 0.16)',
                  }}
                >
                  <MessageCircle className="w-4 h-4 text-[#FF4D6D]" />
                  <span>Chat on WhatsApp</span>
                </a>
              ) : (
                <a
                  href="/contact"
                  onClick={() => sound.playClick(700)}
                  className="btn-tactile inline-flex items-center gap-2 min-h-[46px] px-5 py-3 rounded-full border font-mono text-xs sm:text-sm uppercase tracking-wider text-[#F5F3ED] hover:border-[#FF4D6D]"
                  style={{
                    backgroundColor: '#15161B',
                    borderColor: 'rgba(255, 255, 255, 0.16)',
                  }}
                >
                  <MessageCircle className="w-4 h-4 text-[#FF4D6D]" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-tactile inline-flex items-center gap-2 min-h-[46px] px-4 py-3 rounded-full border font-mono text-xs text-[#CFC8BA] hover:text-white hover:border-[#FF4D6D]"
                style={{
                  backgroundColor: '#15161B',
                  borderColor: 'rgba(255, 255, 255, 0.14)',
                }}
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#FF4D6D]" />}
                <span>{copiedEmail ? 'Copied!' : STUDIO_CONFIG.contactEmail}</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs sm:text-[13px] font-mono">
            {/* Quick Links */}
            <div className="space-y-3">
              <span className="text-xs sm:text-sm uppercase tracking-wider block font-bold text-[#FF4D6D]">
                INDEX
              </span>
              <ul className="space-y-2 text-[#CFC8BA]">
                <li><a href="/services" className="hover:text-[#FF4D6D] hover:translate-x-1 transition-all py-1.5 px-1 inline-flex items-center gap-1 rounded">Services →</a></li>
                <li><a href="/work" className="hover:text-[#FF4D6D] hover:translate-x-1 transition-all py-1.5 px-1 inline-flex items-center gap-1 rounded">Work →</a></li>
                <li><a href="/pricing" className="hover:text-[#FF4D6D] hover:translate-x-1 transition-all py-1.5 px-1 inline-flex items-center gap-1 rounded">Pricing &amp; FAQ →</a></li>
                <li><a href="/about" className="hover:text-[#FF4D6D] hover:translate-x-1 transition-all py-1.5 px-1 inline-flex items-center gap-1 rounded">About →</a></li>
                <li><a href="/contact" className="hover:text-[#FF4D6D] hover:translate-x-1 transition-all py-1.5 px-1 inline-flex items-center gap-1 rounded">Contact →</a></li>
              </ul>
            </div>

            {/* Social Channels */}
            <div className="space-y-3">
              <span className="text-xs sm:text-sm uppercase tracking-wider block font-bold text-[#FF4D6D]">
                CHANNELS
              </span>
              <ul className="space-y-2 text-[#CFC8BA]">
                <li><a href={STUDIO_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4D6D] hover:translate-x-1 transition-all py-1.5 px-1 inline-flex items-center gap-1 rounded">Instagram ↗</a></li>
                <li><a href={STUDIO_CONFIG.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4D6D] hover:translate-x-1 transition-all py-1.5 px-1 inline-flex items-center gap-1 rounded">Facebook Page ↗</a></li>
                <li><a href={STUDIO_CONFIG.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4D6D] hover:translate-x-1 transition-all py-1.5 px-1 inline-flex items-center gap-1 rounded">LinkedIn ↗</a></li>
                <li>
                  <a
                    href={getMailtoUrl('Project Inquiry — Valliance Studio')}
                    aria-label={`Email Us (${STUDIO_CONFIG.contactEmail})`}
                    className="hover:text-[#FF4D6D] hover:translate-x-1 transition-all py-1.5 px-1 inline-flex items-center gap-1.5 rounded"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>Email Us ↗</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Status & Availability */}
            <div className="space-y-3">
              <span className="text-xs sm:text-sm uppercase tracking-wider block font-bold text-[#FF4D6D]">
                STATUS
              </span>
              <ul className="space-y-2 text-[#CFC8BA]">
                <li>US (USD) &amp; UK (GBP)</li>
                <li className="font-semibold text-[#FF4D6D]">● Open for New Projects</li>
                <li>50% Upfront Milestone</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-2 text-xs sm:text-[13px] font-mono text-[#A6A095]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-center sm:text-left">
            <span>© 2026 VALLIANCE STUDIO LTD. ALL RIGHTS RESERVED.</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">BUILT WITH INTENT &amp; CODE</span>
            <span className="hidden sm:inline">·</span>
            <button
              type="button"
              onClick={() => {
                sound.playClick(600);
                openCookiePreferences();
              }}
              className="min-h-[44px] px-2.5 py-1.5 inline-flex items-center hover:text-[#FF4D6D] transition-colors underline underline-offset-4 cursor-pointer"
            >
              COOKIE PREFERENCES
            </button>
          </div>

          <button
            onClick={scrollToTop}
            className="btn-tactile inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border text-xs sm:text-sm font-mono transition-all active:scale-[0.97] text-[#F5F3ED] hover:text-[#FF4D6D]"
            style={{
              backgroundColor: '#15161B',
              borderColor: 'rgba(255, 255, 255, 0.16)',
            }}
            data-cursor="hover"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Oversized Architectural Watermark SVG (keeps decorative background exempt from text contrast failures) */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1200 118"
        preserveAspectRatio="xMidYMax meet"
        className="pointer-events-none select-none mt-8 -mb-8 sm:-mb-12 w-full h-auto block"
      >
        <text
          x="50%"
          y="96"
          textAnchor="middle"
          fill="#FFFFFF"
          fillOpacity="0.05"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: '120px',
            letterSpacing: '-0.04em',
          }}
        >
          VALLIANCE STUDIO
        </text>
      </svg>
    </footer>
  );
};
