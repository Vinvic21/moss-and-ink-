import { Navigation } from 'lucide-react';
import { directionsUrl, whatsappHref } from '../data/businessInfo.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import { gallery } from '../data/gallery.js';
import logo from '../assets/logo.webp';
import StatusChip from './StatusChip.jsx';

const pick = (id) => gallery.find((g) => g.id === id);
const a = pick('mirror');
const b = pick('koi');
const c = pick('moons');

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <StatusChip className="pop" />
          <h1 id="hero-title" className="hero__title">
            <span className="pop" style={{ '--i': 1 }}>Moss &amp; Ink</span>{' '}
            <span className="pop" style={{ '--i': 2 }}>Tattoo Co.</span>
          </h1>
          <p className="hero__lead pop" style={{ '--i': 3 }}>
            A tattoo shop in Benton, Arkansas. Bring your idea and we&rsquo;ll make sure it works at the size you want.
          </p>
          <div className="hero__actions pop" style={{ '--i': 4 }}>
            <a className="btn btn--lime" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={20} />
              Book on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="btn btn--clay" href={directionsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation size={20} aria-hidden="true" />
              Get directions
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="hero__art">
          <span className="blob blob--lime" aria-hidden="true" />
          <span className="blob blob--moss" aria-hidden="true" />

          <figure className="art art--a pop" style={{ '--i': 2 }}>
            <div className="clay-frame float" style={{ '--f': '0s' }}>
              <img src={a.src} width={a.w} height={a.h} alt={a.alt} fetchpriority="high" />
            </div>
          </figure>

          <figure className="art art--b pop" style={{ '--i': 3 }}>
            <div className="clay-frame float" style={{ '--f': '-2.4s' }}>
              <img src={b.src} width={b.w} height={b.h} alt={b.alt} />
            </div>
          </figure>

          <figure className="art art--c pop" style={{ '--i': 4 }}>
            <div className="clay-frame float" style={{ '--f': '-4.1s' }}>
              <img src={c.src} width={c.w} height={c.h} alt={c.alt} />
            </div>
          </figure>

          <div className="art art--logo pop" style={{ '--i': 5 }}>
            <div className="logo-disc float" style={{ '--f': '-1.2s' }}>
              <img src={logo} width="640" height="640" alt="Moss & Ink Tattoo Co. neon sign logo with a tattoo machine and laurel branches" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}