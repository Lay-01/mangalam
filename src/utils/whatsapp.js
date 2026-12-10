import { business } from '../data/business.js';

// Plain-language labels reused across enquiry messages, so the WhatsApp
// message Mangalam receives reads like a well-filled form.

export function buildWhatsAppLink(title, fields) {
  // While a booking/enquiries redirect URL is configured, every WhatsApp
  // enquiry button simply opens it (new tab).
  if (business.bookingUrl) return business.bookingUrl;

  const number = (business.whatsappNumber || '').replace(/\D/g, '');
  if (!number) return null;

  const lines = [title, ''];
  Object.entries(fields).forEach(([label, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      lines.push(`${label}: ${value}`);
    }
  });

  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
}

// Returns a status so callers can show honest feedback:
// 'sent' (enquiry destination opened), 'unconfigured' (no destination configured yet).
export function sendEnquiry(title, fields) {
  const link = buildWhatsAppLink(title, fields);
  if (!link) return 'unconfigured';
  window.open(link, '_blank', 'noopener,noreferrer');
  return 'sent';
}
