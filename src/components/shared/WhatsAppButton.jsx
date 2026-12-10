import { MessageCircle } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';

export default function WhatsAppButton({
  label = 'Enquire on WhatsApp',
  title = 'Hello Mangalam, I would like to enquire.',
  fields = {},
  variant = 'secondary',
  className = '',
}) {
  const link = buildWhatsAppLink(title, fields);
  if (!link) return null;
  return (
    <Button href={link} variant={variant} className={className}>
      <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
      {label}
    </Button>
  );
}
