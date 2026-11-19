import { business, phoneHref, directionsUrl } from '../data/businessInfo.js';
import logo from '../assets/logo.webp';

const links = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Gallery', '#gallery'],
  ['Hours', '#hours'],
  ['Visit', '#visit'],
];

export default function Footer() {
  const { address } = business;
  return (
    <footer className="site-footer on-dark">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={logo} width="72" height="72" alt="" loading="lazy" />
          <div>
            <p className="footer__name">{business.name}</p>
            <p>{business.category} in {address.city}, Arkansas</p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="footer__links">
            {links.map(([label, href]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>

        <address className="footer__contact">
          {address.street}, {address.suite}
          <br />
          {address.city}, {address.region} {address.postalCode}
          <br />
          <a href={phoneHref}>{business.phone.display}</a>
          <br />
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
            Directions<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </address>
      </div>
      <p className="container footer__legal">&copy; {new Date().getFullYear()} {business.name}</p>
    </footer>
  );
}
