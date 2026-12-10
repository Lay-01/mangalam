import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { GraduationCap, Home, Menu, Sparkles } from 'lucide-react';
import MobileNavigation from './MobileNavigation.jsx';

const items = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Services', to: '/services', icon: Sparkles },
  { label: 'Courses', to: '/courses', icon: GraduationCap },
];

function BottomNavItem({ label, to, Icon }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className="flex min-h-[62px] flex-col items-center justify-center gap-1 text-[11px] font-medium text-espresso/70"
    >
      {({ isActive }) => (
        <>
          <span
            className={`inline-flex items-center justify-center rounded-full px-3.5 py-1 transition-colors duration-200 ${
              isActive ? 'bg-gold-soft text-espresso' : ''
            }`}
          >
            <Icon className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className={isActive ? 'font-semibold text-espresso' : ''}>{label}</span>
        </>
      )}
    </NavLink>
  );
}

export default function BottomNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Mobile quick navigation"
        className="fixed inset-x-0 bottom-0 z-[70] border-t border-line bg-cream/95 shadow-[0_-6px_24px_rgba(66,37,28,0.06)] backdrop-blur lg:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <ul className="mx-auto flex max-w-md items-stretch">
          {items.map((item) => (
            <li key={item.to} className="flex-1">
              <BottomNavItem label={item.label} to={item.to} Icon={item.icon} />
            </li>
          ))}
          <li className="flex-1">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open more menu"
              className="flex min-h-[62px] w-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-espresso/70"
            >
              <span className="inline-flex items-center justify-center rounded-full px-3.5 py-1">
                <Menu className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden="true" />
              </span>
              More
            </button>
          </li>
        </ul>
      </nav>

      <MobileNavigation open={menuOpen} onOpenChange={setMenuOpen} showTrigger={false} />
    </>
  );
}
