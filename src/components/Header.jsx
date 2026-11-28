import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { business, whatsappHref } from '../data/businessInfo.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import logo from '../assets/logo.webp';

const links = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Gallery', '#gallery'],
  ['Hours', '#hours'],
  ['Visit', '#visit'],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="nav clay">
        <a className="brand" href="#top" aria-label={`${business.name}, back to top`} onClick={() => setOpen(false)}>
          <img className="brand__logo" src={logo} width="48" height="48" alt="" />
          <span className="brand__name">{business.shortName}</span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="btn btn--lime btn--sm" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} />
            <span>Book</span>
            <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="mobile-menu clay" aria-label="Mobile">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}