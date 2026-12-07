import {MessageCircle} from 'lucide-react';
import {buildWhatsAppLink, ROUTE_META, type RoutePath} from '../data/content';

interface WhatsAppFloatProps {
  currentPath: RoutePath;
}

export default function WhatsAppFloat({currentPath}: WhatsAppFloatProps) {
  const message = ROUTE_META[currentPath]?.whatsappMessage ?? ROUTE_META['/'].whatsappMessage;

  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Us — chat with Noventix on WhatsApp"
      className="nvx-cta-btn inline-flex items-center gap-2 h-11 px-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-700 whitespace-nowrap"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
