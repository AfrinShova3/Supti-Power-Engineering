import { Phone, MessageSquare } from 'lucide-react';

interface FloatingContactProps {
  onOpenWhatsApp: () => void;
}

export function FloatingContact({ onOpenWhatsApp }: FloatingContactProps) {
  return (
    <div className="hidden sm:flex fixed bottom-6 right-6 z-40 flex-col gap-gutter-sm">
      <a
        href="tel:+8801700000000"
        aria-label="Call Supti Power Engineering"
        className="inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary shadow-md border border-light-primary-container hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
      >
        <Phone className="w-4 h-4 text-industrial-orange" aria-hidden="true" />
        <span className="font-label text-[12px] leading-4 font-semibold">
          Call Now
        </span>
      </a>
      <button
        type="button"
        onClick={onOpenWhatsApp}
        aria-label="WhatsApp Supti Power Engineering"
        className="inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-industrial-orange text-on-industrial-orange shadow-md hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 whitespace-nowrap cursor-pointer"
      >
        <MessageSquare className="w-4 h-4" aria-hidden="true" />
        <span className="font-label text-[12px] leading-4 font-semibold">
          WhatsApp
        </span>
      </button>
    </div>
  );
}
