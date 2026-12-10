export const business = {
  name: 'Mangalam',
  tagline: 'MAKEUP ACADEMY & STUDIO',
  // Every "Book Now" and WhatsApp enquiry action on the site opens this URL
  // in a new tab. Empty string restores the built-in booking modal / wa.me links.
  bookingUrl: 'https://thesocialdev.co.in/',
  // TODO (owner): fill in the real business details below.
  // The site degrades gracefully while these are empty: phone/email icons,
  // address, hours and WhatsApp actions are hidden until configured.
  phoneDisplay: '',
  phoneHref: '',
  whatsappNumber: '', // digits only, with country code, e.g. '91XXXXXXXXXX'
  email: '',
  address: '',
  hours: '',
  instagram: '',
};

export const hasWhatsApp = () => Boolean(business.whatsappNumber);
export const hasPhone = () => Boolean(business.phoneDisplay);
