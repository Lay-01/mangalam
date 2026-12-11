import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Logo from './Logo.jsx';
import { footerExploreLinks, footerServiceLinks } from '../../data/navigation.js';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';

function FooterColumn({ title, children }) {
  return (
    <nav aria-label={title}>
      <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-espresso md:text-[12px]">{title}</h3>
      <div className="mt-3">{children}</div>
    </nav>
  );
}

export default function Footer({ className = '' }) {
  const whatsappLink = buildWhatsAppLink('Hello Mangalam, I would like to enquire.');
  const year = new Date().getFullYear();

  return (
    <footer className={`bg-beige ${className}`}>
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-6 py-8 md:grid-cols-3 md:gap-12 md:py-12">
        <div className="col-span-2 md:col-span-1">
          <Logo />
        </div>

        <FooterColumn title="Explore">
          <ul className="flex flex-col gap-1.5">
            {footerExploreLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="inline-flex min-h-[40px] items-center text-[14px] leading-snug text-body transition-colors hover:text-espresso"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="Services">
          <ul className="flex flex-col gap-1.5">
            {footerServiceLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.path}
                  className="inline-flex min-h-[40px] items-center text-[14px] leading-snug text-body transition-colors hover:text-espresso"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {whatsappLink ? (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-[36px] items-center justify-center gap-2 rounded-full border border-gold bg-transparent px-4 py-1.5 text-[12px] font-medium text-gold transition-colors hover:bg-gold hover:text-espresso"
            >
              <MessageCircle className="h-[14px] w-[14px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              WhatsApp
            </a>
          ) : null}
        </FooterColumn>
      </div>

      <div className="border-t border-espresso/10">
        <div className="shell py-3 text-center text-[12px] text-muted md:text-left">
          <p>© {year} Mangalam — Makeup Academy &amp; Studio</p>
        </div>
      </div>
    </footer>
  );
}
