import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import MobileMenuPanel from './MobileMenuPanel.jsx';

/*
 * Mobile-only (<768px) header for every route: logo left, Menu/Close
 * text trigger right. Desktop uses Navbar (which is max-md:hidden).
 */
export default function MobileHeader() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const panelId = 'mobile-menu-panel';

  const closeMenu = useCallback(() => {
    setOpen((wasOpen) => {
      if (wasOpen) {
        // Return focus to the trigger after the panel unmounts.
        requestAnimationFrame(() => triggerRef.current?.focus());
      }
      return false;
    });
  }, []);

  return (
    <header className="sticky top-0 z-[80] border-b border-line/60 bg-ivory/90 backdrop-blur md:hidden">
      <div className="flex h-14 items-center justify-between px-4 min-[360px]:px-5">
        {/* Reference lockup: lotus + wordmark only (no sub-caption on mobile) */}
        <Link to="/" aria-label="Mangalam — home" className="inline-flex min-w-0 items-center gap-2.5 min-[400px]:gap-3">
          <svg
            width="42"
            height="30"
            viewBox="0 0 48 34"
            fill="none"
            aria-hidden="true"
            className="h-[25px] w-9 shrink-0 min-[400px]:h-[30px] min-[400px]:w-[42px]"
          >
            <path
              d="M24 3c4.2 5 6.2 9.4 6.2 13.5 0 5-2.8 8.6-6.2 11.2-3.4-2.6-6.2-6.2-6.2-11.2C17.8 12.4 19.8 8 24 3z"
              fill="#EBC692"
              stroke="#42251C"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M7 13c5.2.8 9.4 3.2 12 6.8-2 4.4-5.9 7.1-10.3 7.5C6.4 24.6 6.6 18.4 7 13z"
              fill="#EBC692"
              fillOpacity="0.65"
              stroke="#42251C"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M41 13c-5.2.8-9.4 3.2-12 6.8 2 4.4 5.9 7.1 10.3 7.5 2.3-2.7 2.1-8.9 1.7-14.3z"
              fill="#EBC692"
              fillOpacity="0.65"
              stroke="#42251C"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path d="M10 29.5c4.2 2.4 9 3.5 14 3.5s9.8-1.1 14-3.5" stroke="#42251C" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <span className="font-display text-[24px] font-semibold leading-none tracking-wide text-espresso min-[400px]:text-[28px]">
            Mangalam
          </span>
        </Link>
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-espresso"
        >
          {open ? (
            <span aria-hidden="true" className="relative block h-[18px] w-[22px]">
              <span className="absolute left-0 top-1/2 block h-[2px] w-[22px] -translate-y-1/2 rotate-45 rounded-full bg-espresso" />
              <span className="absolute left-0 top-1/2 block h-[2px] w-[22px] -translate-y-1/2 -rotate-45 rounded-full bg-espresso" />
            </span>
          ) : (
            <span aria-hidden="true" className="flex flex-col items-end gap-[6px]">
              <span className="block h-[2px] w-[26px] rounded-full bg-espresso" />
              <span className="block h-[2px] w-[16px] rounded-full bg-espresso" />
            </span>
          )}
        </button>
      </div>
      <MobileMenuPanel open={open} panelId={panelId} onClose={closeMenu} />
    </header>
  );
}
