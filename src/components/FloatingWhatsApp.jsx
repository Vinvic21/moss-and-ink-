import { business, whatsappHref } from '../data/businessInfo.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function FloatingWhatsApp() {
  return (
    <a
      className="wa-float"
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Book with ${business.name} on WhatsApp (opens in a new tab)`}
    >
      <WhatsAppIcon size={32} />
    </a>
  );
}