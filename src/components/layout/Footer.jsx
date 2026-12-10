import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Logo from './Logo.jsx';
import { business } from '../../data/business.js';
import { footerExploreLinks, footerServiceLinks } from '../../data/navigation.js';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';

function FooterColumn({ title, children }) {
  return (
    <nav aria-label={title}>
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso md:text-[13px]">{title}</h3>
      <div className="mt-2 md:mt-4">{children}</div>
    </nav>
  );
}

export default function Footer() {
  const whatsappLink = buildWhatsAppLink('Hello Mangalam, I would like to enquire.');
  const year = new Date().getFullYear();

  const contactItems = [];
  if (business.phoneDisplay) {
    contactItems.push({
      key: 'phone',
      icon: Phone,
      label: business.phoneDisplay,
      href: business.phoneHref || `tel:${business.phoneDisplay.replace(/\s+/g, '')}`,
    });
  }
  if (business.email) {
    contactItems.push({ key: 'email', icon: Mail, label: business.email, href: `mailto:${business.email}` });
  }
  if (business.address) {
    contactItems.push({ key: 'address', icon: MapPin, label: business.address });
  }
  if (business.instagram) {
    contactItems.push({ key: 'instagram', icon: Instagram, label: 'Instagram', href: business.instagram });
  }
  if (whatsappLink) {
    contactItems.push({ key: 'whatsapp', icon: MessageCircle, label: 'WhatsApp', href: whatsappLink });
  }

  return (
    <footer className="bg-beige">
      <div className="shell grid gap-5 py-5 md:grid-cols-2 md:gap-12 md:py-16 lg:grid-cols-4 lg:py-24">
        <div>
          <Logo />
          <p className="mt-3 max-w-[280px] text-[13px] leading-snug text-body md:mt-5 md:text-[15px] md:leading-relaxed">
            A makeup academy and bridal studio crafting personalized looks and professional artists.
          </p>
        </div>

        <FooterColumn title="Explore">
          <ul className="flex flex-col gap-1 md:gap-2.5">
            {footerExploreLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="inline-flex min-h-[32px] items-center text-[13px] text-body transition-colors hover:text-espresso md:min-h-[44px] md:text-[15px]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="Services">
          <ul className="flex flex-col gap-1 md:gap-2.5">
            {footerServiceLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.path} className="inline-flex min-h-[32px] items-center text-[13px] text-body transition-colors hover:text-espresso md:min-h-[44px] md:text-[15px]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="Get in Touch">
          {contactItems.length > 0 ? (
            <ul className="flex flex-col gap-1.5 md:gap-3">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <Icon className="mt-0.5 h-[15px] w-[15px] shrink-0 text-espresso md:h-[18px] md:w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{item.label}</span>
                  </>
                );
                return (
                  <li key={item.key}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="flex min-h-[32px] items-start gap-2 text-[13px] text-body transition-colors hover:text-espresso md:min-h-[44px] md:gap-2.5 md:text-[15px]"
                      >
                        {content}
                      </a>
                    ) : (
                      <span className="flex items-start gap-2 text-[13px] text-body md:gap-2.5 md:text-[15px]">{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-[13px] leading-relaxed text-body md:text-[15px]">
              Contact details will appear here once configured.
            </p>
          )}
        </FooterColumn>
      </div>

      <div className="border-t border-espresso/10">
        <div className="shell flex flex-col items-center justify-between gap-1.5 py-3 text-[11px] text-muted sm:flex-row md:gap-3 md:py-6 md:text-[13px]">
          <p>© {year} Mangalam — Makeup Academy &amp; Studio. All rights reserved.</p>
          <p className="max-md:text-center md:text-left">Privacy Policy and Terms will be published once reviewed copy is available.</p>
        </div>
      </div>
    </footer>
  );
}
