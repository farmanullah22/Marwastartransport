import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const { settings } = useSettings();
  const href = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to enquire about renting a refrigerated commercial truck in the UAE.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contact ${settings.businessName} via WhatsApp`}
      className="group fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-sm border border-[#D5A64A]/60 bg-[#191F29]/95 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F0] shadow-gold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D5A64A] hover:text-[#10151D] sm:bottom-5 sm:right-5 sm:h-auto sm:w-auto sm:px-4 sm:py-3"
    >
      <MessageCircle className="h-5 w-5 text-[#D5A64A] group-hover:text-[#10151D] sm:h-4 sm:w-4" />
      <span className="hidden sm:inline">WhatsApp Fleet Desk</span>
    </a>
  );
}

export default FloatingWhatsApp;
