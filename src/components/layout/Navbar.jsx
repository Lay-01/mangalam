import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import Logo from './Logo.jsx';
import { useBooking } from './BookingContext.jsx';
import { primaryLinks } from '../../data/navigation.js';
import { otherServices, weddingServices } from '../../data/services.js';
import { business } from '../../data/business.js';

function desktopLinkClass(isActive) {
  return `inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-200 ${
    isActive ? 'bg-gold-soft text-espresso' : 'text-espresso/80 hover:bg-beige hover:text-espresso'
  }`;
}

// The homepage has its own minimal mobile header (logo + hamburger, <768px).
// On that page/range the standard header's Book pill is hidden; the drawer
// (via the mobile header) still offers Book Now. Other pages are unaffected.
function isMobileHome(location) {
  return location.pathname === '/';
}

export default function Navbar() {
  const { openBooking } = useBooking();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
  }, [location.pathname]);

  const servicesActive = location.pathname.startsWith('/services');

  const handleDropdownKeyDown = (event) => {
    if (event.key === 'Escape') setDropdownOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-[80] border-b backdrop-blur transition-all duration-200 ${
          scrolled ? 'border-line bg-ivory shadow-[0_6px_24px_rgba(66,37,28,0.06)]' : 'border-line/60 bg-ivory/90'
        } ${isMobileHome(location) ? 'max-md:hidden' : ''}`}
      >
        <div className="shell flex h-[60px] items-center justify-between gap-3 lg:h-20 lg:gap-4">
          <span className={isMobileHome(location) ? 'max-md:hidden' : ''}>
            <Logo />
          </span>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {primaryLinks.map((link) =>
                link.label === 'Services' ? (
                  <li
                    key={link.path}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                    onKeyDown={handleDropdownKeyDown}
                  >
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={dropdownOpen}
                      onClick={() => setDropdownOpen((v) => !v)}
                      className={desktopLinkClass(servicesActive)}
                    >
                      Services
                      <ChevronDown
                        className={`ml-1 h-4 w-4 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="absolute left-1/2 top-full w-[560px] max-w-[calc(100vw-3rem)] -translate-x-1/2 pt-3"
                        >
                          <div className="rounded-2xl border border-line bg-cream p-6 shadow-lift">
                            <div className="grid grid-cols-2 gap-8">
                              <div>
                                <p className="eyebrow mb-3">Wedding Makeup</p>
                                <ul className="flex flex-col">
                                  {weddingServices.map((service) => (
                                    <li key={service.slug}>
                                      <Link
                                        to={`/services/${service.slug}?category=wedding`}
                                        onClick={() => setDropdownOpen(false)}
                                        className="block rounded-lg px-2 py-2 text-[15px] text-espresso/85 transition-colors hover:bg-beige hover:text-espresso"
                                      >
                                        {service.title}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="eyebrow mb-3">Other Makeup Services</p>
                                <ul className="flex flex-col">
                                  {otherServices.map((service) => (
                                    <li key={service.slug}>
                                      <Link
                                        to={`/services/${service.slug}?category=other`}
                                        onClick={() => setDropdownOpen(false)}
                                        className="block rounded-lg px-2 py-2 text-[15px] text-espresso/85 transition-colors hover:bg-beige hover:text-espresso"
                                      >
                                        {service.title}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                            <Link
                              to="/services"
                              onClick={() => setDropdownOpen(false)}
                              className="mt-5 inline-flex min-h-[44px] items-center gap-2 border-t border-line pt-4 text-[15px] font-semibold text-espresso hover:underline underline-offset-4"
                            >
                              View all services
                              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      className={({ isActive }) => desktopLinkClass(isActive)}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {business.phoneDisplay ? (
              <a
                href={business.phoneHref || `tel:${business.phoneDisplay.replace(/\s+/g, '')}`}
                className="hidden items-center gap-2 rounded-full border border-line bg-cream px-4 py-2.5 text-[14px] font-medium text-espresso transition-colors hover:bg-beige xl:inline-flex"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                {business.phoneDisplay}
              </a>
            ) : null}
            <button
              type="button"
              onClick={() => openBooking()}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-[14px] font-semibold text-espresso shadow-sm transition-all duration-200 hover:bg-gold-hover sm:min-h-[44px] sm:gap-2 sm:px-5 sm:text-[15px] ${isMobileHome(location) ? 'max-md:hidden' : ''}`}
            >
              Book
              <span className="hidden sm:inline">Now</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
