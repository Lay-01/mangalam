import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { useBooking } from './BookingContext.jsx';
import { primaryLinks } from '../../data/navigation.js';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';

const contactLink = { label: 'Contact', path: '/contact' };

export default function MobileNavigation({ open, onOpenChange, showTrigger = true }) {
  const { openBooking } = useBooking();
  const location = useLocation();
  const whatsappLink = buildWhatsAppLink('Hello Mangalam, I would like to enquire.');

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onOpenChange(false);
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onOpenChange]);

  useEffect(() => {
    onOpenChange(false);
  }, [location.pathname, onOpenChange]);

  const close = () => onOpenChange(false);

  const linkClass = ({ isActive }) =>
    `flex min-h-[56px] items-center rounded-xl px-4 font-display text-[22px] font-medium transition-colors ${
      isActive ? 'bg-gold-soft text-espresso' : 'text-espresso/85 hover:bg-beige'
    }`;

  const links = [...primaryLinks, contactLink];

  return (
    <>
      {showTrigger ? (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-cream text-espresso transition-colors hover:bg-beige lg:hidden"
        >
          <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      ) : null}

      {createPortal(
        <AnimatePresence>
          {open && (
            <>
              <motion.button
                type="button"
                aria-label="Close menu"
                className="fixed inset-0 z-[95] bg-espresso/50 lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={close}
              />
              <motion.aside
                aria-label="Mobile navigation"
                className="fixed inset-y-0 right-0 z-[100] flex w-[86%] max-w-[360px] flex-col bg-cream shadow-lift lg:hidden"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
                  <Logo onClick={close} />
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close menu"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ivory text-espresso transition-colors hover:bg-beige"
                  >
                    <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-5">
                  <ul className="flex flex-col gap-1">
                    {links.map((link) => (
                      <li key={link.path}>
                        <NavLink
                          to={link.path}
                          end={link.path === '/'}
                          className={
                            link.path === '/services'
                              ? ({ isActive }) =>
                                  linkClass({ isActive: isActive || location.pathname.startsWith('/services') })
                              : linkClass
                          }
                          onClick={close}
                        >
                          {link.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="flex flex-col gap-3 border-t border-line px-5 py-5">
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      openBooking();
                    }}
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-[16px] font-semibold text-espresso shadow-sm transition-colors hover:bg-gold-hover"
                  >
                    Book Now
                    <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  {whatsappLink ? (
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-espresso/50 px-6 py-3 text-[16px] font-semibold text-espresso transition-colors hover:bg-beige"
                    >
                      <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                      Enquire on WhatsApp
                    </a>
                  ) : null}
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
