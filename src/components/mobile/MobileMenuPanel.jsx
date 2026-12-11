import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const primaryItems = [
  { label: 'Services', path: '/services' },
  { label: 'Academy', path: '/courses' },
];

const secondaryItems = [
  { label: 'About', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export default function MobileMenuPanel({ open, panelId, onClose }) {
  const location = useLocation();
  const panelRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => {
      firstLinkRef.current?.focus();
    }, 60);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const isActive = (path) =>
    path === '/services'
      ? location.pathname.startsWith('/services')
      : path === '/courses'
        ? location.pathname.startsWith('/courses')
        : location.pathname === path;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-[75] bg-espresso/40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-modal="false"
            aria-label="Site menu"
            className="fixed inset-x-0 top-14 z-[76] max-h-[calc(100dvh-56px)] overflow-y-auto border-b border-line bg-ivory shadow-[0_18px_40px_rgba(66,37,28,0.10)] md:hidden"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <nav aria-label="Mobile" className="px-5 py-4">
              <ul className="flex flex-col">
                {primaryItems.map((item, index) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      ref={index === 0 ? firstLinkRef : undefined}
                      onClick={onClose}
                      aria-current={isActive(item.path) ? 'page' : undefined}
                      className={`flex min-h-[56px] items-center justify-between gap-3 border-b border-line/70 py-3 transition-colors ${
                        isActive(item.path) ? 'text-espresso' : 'text-espresso/90'
                      }`}
                    >
                      <span className="relative font-display text-[28px] font-semibold leading-none">
                        {item.label}
                        {isActive(item.path) ? (
                          <span aria-hidden="true" className="absolute -bottom-1.5 left-0 h-[3px] w-10 rounded-full bg-gold" />
                        ) : null}
                      </span>
                      <ChevronRight className="h-5 w-5 shrink-0 text-espresso/60" strokeWidth={1.5} aria-hidden="true" />
                    </NavLink>
                  </li>
                ))}
              </ul>

              <ul className="mt-1 flex items-center gap-6">
                {secondaryItems.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      onClick={onClose}
                      aria-current={isActive(item.path) ? 'page' : undefined}
                      className={`inline-flex min-h-[44px] items-center text-[15px] font-medium transition-colors ${
                        isActive(item.path) ? 'text-espresso underline decoration-gold decoration-2 underline-offset-8' : 'text-espresso/80 hover:text-espresso'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
