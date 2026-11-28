import { PenTool, Type, Palette, Gem } from 'lucide-react';
import Reveal from './Reveal.jsx';

const services = [
  {
    Icon: PenTool,
    title: 'Custom tattoos',
    text: 'Bring your own idea and talk it through with the shop. Designs are fitted to the size and placement you want.',
  },
  {
    Icon: Type,
    title: 'Name tattoos',
    text: 'Lettering pieces for names and words. Ask the shop about available lettering styles.',
  },
  {
    Icon: Palette,
    title: 'Color work',
    text: 'Color can be added to a design. Ask about it when you message the shop.',
  },
  {
    Icon: Gem,
    title: 'Piercings',
    text: 'Piercings are offered on select days by a guest piercer. Message the shop to check current availability.',
  },
];

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <Reveal>
          <h2 id="services-title" className="h2">What we do</h2>
          <p className="lede">Message the shop on WhatsApp to ask about any of these or to plan your piece.</p>
        </Reveal>
        <ul className="services__grid">
          {services.map(({ Icon, title, text }, i) => (
            <Reveal as="li" className="clay service" delay={i * 90} key={title}>
              <span className="icon-puff" aria-hidden="true"><Icon size={28} /></span>
              <h3 className="h3">{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}