import { Navigation, MapPin, Car } from 'lucide-react';
import { business, hours, fullAddress, phoneHref, whatsappHref, directionsUrl } from '../data/businessInfo.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import { formatRange } from '../utils/hours.js';
import { useOpenStatus } from '../hooks/useOpenStatus.js';
import StatusChip from './StatusChip.jsx';
import Reveal from './Reveal.jsx';

export default function Visit() {
  const status = useOpenStatus();
  const { address } = business;

  return (
    <section className="section" aria-labelledby="visit-title">
      <div className="container">
        <Reveal>
          <h2 id="visit-title" className="h2">Visit the shop</h2>
          <p className="lede">Hours can change, so call the shop to confirm before you come in.</p>
        </Reveal>

        <div className="visit__grid">
          <Reveal className="clay hours" id="hours">
            <h3 className="h3">Opening hours</h3>
            <StatusChip />
            <table className="hours__table">
              <caption className="sr-only">Opening hours, Central Time</caption>
              <tbody>
                {hours.map((entry) => {
                  const today = status && status.dayIndex === entry.js;
                  return (
                    <tr key={entry.day} className={today ? 'is-today' : undefined}>
                      <th scope="row">
                        {entry.day}
                        {today && <span className="sr-only"> (today)</span>}
                      </th>
                      <td className={entry.open == null ? 'is-closed' : undefined}>{formatRange(entry)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="note">All times are Central Time.</p>
          </Reveal>

          <Reveal className="clay clay--dark find" id="visit" delay={120}>
            <h3 className="h3">Find the shop</h3>
            <address className="find__address">
              <span className="icon-puff icon-puff--sm" aria-hidden="true"><MapPin size={20} /></span>
              <span>
                <strong>{business.name}</strong>
                <br />
                {address.street}, {address.suite}
                <br />
                {address.city}, {address.region} {address.postalCode}
              </span>
            </address>
            <p className="find__phone">
              Ready to book? Message the shop on WhatsApp. For other questions, call{' '}
              <a href={phoneHref}>{business.phone.display}</a>.
            </p>
            <div className="find__actions">
              <a className="btn btn--lime" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={20} />
                Book on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a className="btn btn--ghost" href={directionsUrl} target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${fullAddress} (opens in a new tab)`}>
                <Navigation size={20} aria-hidden="true" />
                Get directions
              </a>
            </div>
            <p className="find__parking">
              <Car size={20} aria-hidden="true" />
              <span>{business.parking}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}