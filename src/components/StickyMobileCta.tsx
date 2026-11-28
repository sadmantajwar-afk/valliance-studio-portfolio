import React from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { sound } from '../utils/audio';
import { getWhatsAppUrl, triggerBookingCall } from '../config/studio';

interface StickyMobileCtaProps {
  onBookCall: () => void;
  onOpenContact: () => void;
}

export const StickyMobileCta: React.FC<StickyMobileCtaProps> = ({
  onBookCall,
  onOpenContact,
}) => {
  const whatsappUrl = getWhatsAppUrl();

  const handleBookClick = () => {
    sound.playChime();
    triggerBookingCall(onBookCall);
  };

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t backdrop-blur-xl px-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-colors duration-200"
      style={{
        backgroundColor: 'var(--theme-glass-bg)',
        borderColor: 'var(--theme-border-strong)',
      }}
      role="region"
      aria-label="Quick Contact Actions"
    >
      <div className="flex items-center gap-2 max-w-lg mx-auto">
        <button
          type="button"
          onClick={handleBookClick}
          className="btn-tactile flex-1 min-w-0 min-h-[44px] px-4 py-2.5 rounded-full bg-[#E01A40] hover:bg-[#FF2A44] text-white font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(224,26,64,0.35)] flex items-center justify-center gap-2 active:scale-[0.97]"
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate min-[400px]:hidden">Book a free call</span>
          <span className="truncate hidden min-[400px]:inline">Book a free 15-min call</span>
        </button>

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playClick(700)}
            className="btn-tactile min-h-[44px] min-w-[44px] px-3 min-[360px]:px-3.5 py-2.5 rounded-full border font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shrink-0"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border-strong)',
              color: 'var(--theme-text-primary)',
            }}
            aria-label="Message on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 text-[#E01A40]" />
            <span className="hidden min-[360px]:inline">WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              sound.playClick(700);
              onOpenContact();
            }}
            className="btn-tactile min-h-[44px] min-w-[44px] px-3 min-[360px]:px-3.5 py-2.5 rounded-full border font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shrink-0"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border-strong)',
              color: 'var(--theme-text-primary)',
            }}
            aria-label="Message via WhatsApp or contact form"
          >
            <MessageCircle className="w-4 h-4 text-[#E01A40]" />
            <span className="hidden min-[360px]:inline">Message</span>
          </button>
        )}
      </div>
    </div>
  );
};
