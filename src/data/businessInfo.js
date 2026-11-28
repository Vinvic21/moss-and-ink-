// Single source of truth for every business fact shown on the site.
// Keep this in sync with the Google Business Profile.
// Day order: Monday first (for display). `js` is the JavaScript weekday (0 = Sunday).
// Times are minutes after midnight, in the shop's local time (America/Chicago).

export const business = {
  name: 'Moss & Ink Tattoo Co.',
  shortName: 'Moss & Ink',
  category: 'Tattoo shop',
  timeZone: 'America/Chicago',
  address: {
    street: '1203 AR-35',
    suite: 'Ste 400',
    city: 'Benton',
    region: 'AR',
    postalCode: '72019',
  },
  phone: { display: '(501) 514-0960', e164: '+15015140960' },
  parking:
    'The shop asks visitors to park in the Olive Garden lot or beside Subway, so spaces stay free for the neighboring businesses.',
};

export const fullAddress = `${business.address.street} ${business.address.suite}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`;

export const phoneHref = `tel:${business.phone.e164}`;

// WhatsApp booking. Number is digits only (country code first, no + or spaces) for wa.me links.
export const whatsapp = { display: '+1 (936) 758-1151', digits: '19367581151' };
export const whatsappMessage = `Hi ${business.name}! I'd like to book a tattoo appointment. Here's my idea: `;
export const whatsappHref = `https://wa.me/${whatsapp.digits}?text=${encodeURIComponent(whatsappMessage)}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

const h = (hrs) => hrs * 60;

export const hours = [
  { day: 'Monday', js: 1, open: null, close: null },
  { day: 'Tuesday', js: 2, open: h(12), close: h(20) },
  { day: 'Wednesday', js: 3, open: h(12), close: h(20) },
  { day: 'Thursday', js: 4, open: h(12), close: h(20) },
  { day: 'Friday', js: 5, open: h(12), close: h(23) },
  { day: 'Saturday', js: 6, open: h(12), close: h(23) },
  { day: 'Sunday', js: 0, open: h(12), close: h(18) },
];