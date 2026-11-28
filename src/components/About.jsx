import { Ruler, Lightbulb, Car } from 'lucide-react';
import { business } from '../data/businessInfo.js';
import Reveal from './Reveal.jsx';

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal className="clay about__card">
          <h2 id="about-title" className="h2">A tattoo shop in Benton, Arkansas</h2>
          <p>
            {business.name} is at {business.address.street}, {business.address.suite}, in {business.address.city}.
            The shop is open Tuesday through Sunday and closed on Mondays.
          </p>
          <p>
            Moss &amp; Ink is a place to bring your own ideas. Browse the work below, then message the shop on WhatsApp to talk about yours.
          </p>
        </Reveal>

        <Reveal className="clay clay--dark tips" delay={120}>
          <h3 className="h3">Before you come in</h3>
          <ul className="tips__list">
            <li>
              <span className="icon-puff icon-puff--sm" aria-hidden="true"><Ruler size={20} /></span>
              <span>Bring your ideas. We&rsquo;ll make sure the design works at the size you want.</span>
            </li>
            <li>
              <span className="icon-puff icon-puff--sm" aria-hidden="true"><Lightbulb size={20} /></span>
              <span>Have a few backup options ready, just in case.</span>
            </li>
            <li>
              <span className="icon-puff icon-puff--sm" aria-hidden="true"><Car size={20} /></span>
              <span>{business.parking}</span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}